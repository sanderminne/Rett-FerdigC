# Testing Patterns for Rett-Ferdig

This document outlines common testing problems and best practices for the Rett-Ferdig project, based on established practices from Cognite and modern testing standards.

## Best Practices Summary

1. **Use type-safe mock creation** with vi.fn() + vi.mocked() or vi.fn(() => ...)
2. **Prefer context injection over vi.mock** when possible; use vi.mock(import(...)) for type safety when needed
3. **Use wrapper components** for context-dependent hooks
4. **Implement full interfaces** in mocks with assert.fail for unused methods
5. **Structure tests** with explicit Arrange-Act-Assert comments for longer tests
6. **Use explicit type annotations** for expected results when verifying complex return types
7. **Isolate common setup** in beforeEach blocks for all tests
8. **Use waitFor for async assertions** to avoid flaky tests
9. **Use Partial<T> over as unknown as T** for better type safety
10. **Use act() for state updates** in React component testing
11. **Use MSW sparingly** - prefer mocking SDK or business logic over REST APIs
12. **Extract helper functions** to the bottom of test files
13. **Target safe URLs in tests** instead of URLs that can cause us to leak data during test runs

## 1. Type-Safe Mock Creation

### Problem

Using vi.fn().mockReturnValue() creates type-unsafe mocks that can become brittle and don't catch type changes.

### Solution

Use one of two type-safe approaches for mock creation:

**Alternative 1: vi.fn() + vi.mocked()**

```typescript
describe('useAgentsQuery', () => {
  let mockContext: UseAgentsQueryContextType;

  beforeEach(() => {
    const userInformation: UserInfo = {
      id: 'jane_doe',
    };
    mockContext = {
      useUserInformation: vi.fn(),
    };
    // Type-safe mock setup with vi.mocked()
    vi.mocked(mockContext.useUserInformation).mockReturnValue({
      data: userInformation,
      isFetched: true,
    });
  });
});
```

**Alternative 2: vi.fn(() => ...)**

```typescript
describe('useAgentsQuery', () => {
  let mockContext: UseAgentsQueryContextType;

  beforeEach(() => {
    const userInformation: UserInfo = {
      id: 'jane_doe',
    };
    // Direct implementation in vi.fn()
    mockContext = {
      useUserInformation: vi.fn(() => ({
        data: userInformation,
        isFetched: true,
      })),
    };
  });
});
```

## 2. Mocking Strategy: Context Injection vs vi.mock

### Problem

External dependencies need to be mocked, but vi.mock can make tests brittle and less focused.

### Solution

Prefer context injection over vi.mock when possible. When vi.mock is necessary, use vi.mock(import(...)) for type safety.

```typescript
// Preferred: Context injection
describe('useAgentsQuery', () => {
  let mockContext: UseAgentsQueryContextType;
  beforeEach(() => {
    mockContext = {
      useUserInformation: vi.fn(),
    };
    // Use context providers in wrapper
  });
});

// When necessary: Type-safe vi.mock for utilities
vi.mock(import('@fusion/navigation-utils'), () => ({
  createLink: vi.fn(),
}));

// Type-safe with async import for partial mocking
vi.mock(import('../utils/validation'), async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    validateJson: vi.fn(),
  };
});
```

## 3. Context Provider Testing Pattern For Hooks

### Problem

Hooks that depend on React context need proper context setup for testing.

### Solution

Extract wrapper components to reusable functions to avoid duplication and improve maintainability:

```typescript
describe('useFilteredAgents', () => {
  let mockContext: UseFilteredAgentsContextInterface;
  let wrapper: React.ComponentType<{ children: React.ReactNode }>;

  beforeEach(() => {
    mockContext = {
      useAgentsQuery: vi.fn(() => ({
        agents,
        refetchAgents: vi.fn(),
        isLoadingAgents: false,
        isErrorFetchingAgents: false,
      })),
      useAgentStorage: vi.fn(),
    };

    // Extract wrapper to a reusable function
    wrapper = createContextWrapper(mockContext);
  });

  it('should filter agents correctly', () => {
    const { result } = renderHook(() => useFilteredAgents('search'), {
      wrapper, // Or call createContextWrapper directly here
    });

    expect(result.current.filteredAgents).toEqual(expectedFilteredAgents);
  });
});

// Helper function for creating wrappers - place at bottom of file
function createContextWrapper(
  mockContext: UseFilteredAgentsContextInterface
): React.ComponentType<{ children: React.ReactNode }> {
  return ({ children }) => (
    <UseFilteredAgentsContext.Provider value={mockContext}>
      {children}
    </UseFilteredAgentsContext.Provider>
  );
}
```

## 4. Interface-Based Mock Implementation

### Problem

Service mocks need to implement entire interfaces consistently without missing methods.

### Solution

Implement the full interface and assert.fail for unused methods:

```typescript
describe('useAgentsQuery', () => {
  let mockAgentStorage: IAgentStorage;

  beforeEach(() => {
    mockAgentStorage = {
      list: vi.fn(),
      retrieve: vi.fn(() => {
        assert.fail('Not implemented');
      }),
      upsert: vi.fn(() => {
        assert.fail('Not implemented');
      }),
      delete: vi.fn(() => {
        assert.fail('Not implemented');
      }),
    };
  });
});
```

## 5. Consistent Arrange-Act-Assert Structure

### Problem

Tests without clear structure are hard to read and maintain.

### Solution

Use explicit Arrange-Act-Assert comments and structure for tests that are more than ~10-15 statements:

```typescript
it('should not fetch agents if user is not found', () => {
  // Arrange
  vi.mocked(mockContext.useUserInformation).mockReturnValue({
    data: undefined,
    isFetched: true,
  });

  // Act
  renderHook(() => useAgentsQuery(mockAgentStorage), {
    wrapper,
  });

  // Assert
  expect(mockAgentStorage.list).not.toHaveBeenCalled();
});
```

## 6. Type-Safe Return Value Assertions

### Problem

Return values from hooks need to match expected types exactly, especially when testing complex objects or ensuring backward compatibility.

### Solution

Use explicit type annotations for expected results when verifying complex return types:

```typescript
it('should return correctly typed result', () => {
  const { result } = renderHook(() => useFilteredAgents(''));

  // Option 1: Using explicit type (requires importing the type)
  expect(result.current).toEqual<UseFilteredAgentsResult>({
    agents,
    filteredAgents: agents,
    isLoadingAgents: false,
    refetchAgents: expect.any(Function),
    searchValue: '',
  });

  // Option 2: Using typeof (infers type from actual result)
  expect(result.current).toEqual<typeof result.current>({
    agents,
    filteredAgents: agents,
    isLoadingAgents: false,
    refetchAgents: expect.any(Function),
    searchValue: '',
  });
});
```

## 7. Isolating Common Setup

### Problem

Complex service dependencies make tests hard to set up and maintain, and common setup code gets duplicated across tests.

### Solution

Use consistent beforeEach setup to isolate common setup for all tests:

```typescript
describe('ApiAgentRuntimeService', () => {
  let service: ApiAgentRuntimeService;
  let mockSdk: CogniteClient;
  let mockSessionApi: AgentSessionApi;

  beforeEach(() => {
    mockSdk = new CogniteClient({
      appId: 'test-app-id',
      project: 'test-project',
      baseUrl: 'https://cognite.test',
      oidcTokenProvider: async () => 'mock-token',
    });
    mockSessionApi = {
      stream: vi.fn(() => mockStreamSession),
    } as Partial<AgentSessionApi> as AgentSessionApi;

    service = ApiAgentRuntimeService.withAgentSessionApi(
      mockSdk,
      mockSessionApi,
      createMockAgent()
    );
  });
});
```

## 8. Async Testing with waitFor

### Problem

Async state changes can lead to flaky tests when assertions run before state updates complete.

### Solution

Use waitFor for assertions that depend on async state changes:

```typescript
it('should update state asynchronously', async () => {
  // Arrange
  const { result } = renderHook(() => useAsyncHook());

  // Act
  act(() => {
    result.current.triggerAsyncAction();
  });

  // Assert - Use waitFor for async assertions
  await waitFor(() => expect(result.current.isSaved).toBe(true));
  await waitFor(() => expect(result.current.isLoading).toBe(false));
});
```

## 9. Using Partial<T> over as unknown as T

### Problem

Using as unknown as T bypasses all type checking and can hide type errors.

### Solution

Use Partial<T> with as T to maintain type safety while only mocking needed properties:

```typescript
// Good: Type-safe partial mocking
function createMockAgent(overrides: Partial<AiAgent> = {}): AiAgent {
  const defaultAgent: Partial<AiAgent> = {
    externalId: 'test-agent',
    name: 'Test Agent',
    isPublished: false,
    tools: [],
  };
  return { ...defaultAgent, ...overrides } as AiAgent;
}

// Good: Partial interface implementation
const mockStorage: Partial<IAgentStorage> = {
  list: vi.fn(() => Promise.resolve([])),
  retrieve: vi.fn(() => Promise.resolve(mockAgent)),
};
const storage = mockStorage as IAgentStorage;

// Avoid: Completely unsafe casting
const badMock = {} as unknown as IAgentStorage; // No type checking at all
const badAgent = { name: 'test' } as unknown as AiAgent; // Missing required fields
```

## 10. Using act() for State Updates

### Problem

React state updates outside of React's rendering cycle can cause warnings and unpredictable test behavior.

### Solution

Wrap state-changing operations in act() to ensure proper React lifecycle handling:

```typescript
import { act, renderHook } from '@testing-library/react';

it('should handle user interactions properly', async () => {
  const { result } = renderHook(() => useCounter());

  // Wrap synchronous state updates in act()
  act(() => {
    result.current.increment();
  });
  expect(result.current.count).toBe(1);

  // Wrap async state updates
  await act(async () => {
    await result.current.incrementAsync();
  });
  expect(result.current.count).toBe(2);
});

// For component testing
it('should update state when button is clicked', () => {
  render(<Counter />);
  act(() => {
    fireEvent.click(screen.getByRole('button', { name: 'increment' }));
  });
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
```

## 11. Integration Testing with MSW

### Problem

Integration tests need to test real HTTP interactions, but we prefer mocking at the business logic level rather than the network level.

### Solution

Use MSW sparingly when testing actual HTTP integration is required. Prefer mocking SDK methods or business logic instead:

```typescript
// Preferred: Mock at the SDK/service level
describe('AgentService', () => {
  beforeEach(() => {
    vi.mocked(sdk.agents.list).mockResolvedValue({
      items: mockAgents,
    });
  });
});

// When MSW is necessary for integration testing
describe(`${AgentRunnerService.name} integration test`, () => {
  let mockServer: SetupServer;

  beforeAll(() => {
    mockServer = setupServer();
    mockServer.listen();
  });

  afterAll(() => {
    mockServer.close();
  });

  it('should handle real HTTP flow when required', async () => {
    // Use MSW only when you need to test the full HTTP request/response cycle
    mockServer.use(
      rest.post(
        'https://mock.cognitedata.com/api/v1/projects/test/ai/chat/completions',
        async (req, res, ctx) => {
          const capturedRequestBody = await req.json();
          // Assert on the actual request structure
          expect(capturedRequestBody.messages).toBeDefined();
          return res(ctx.json(mockResponse));
        }
      )
    );

    const runner = AgentRunnerService.withRuntime(runtime, stubAgent);
    await runner.invoke(request, {});
  });
});
```

## 12. Helper Function Extraction

### Problem

Large test files become hard to maintain and reusable mock creation logic gets duplicated.

### Solution

Extract helper functions to the bottom of test files for better organization:

```typescript
describe('ApiAgentRuntimeService', () => {
  let service: ApiAgentRuntimeService;
  let mockToolFunction: AgentToolFunction;
  let mockTool: AgentFrontendTool;

  beforeEach(() => {
    // Arrange: Create mocks using helper functions
    const schema = createMockSchema();
    mockToolFunction = createMockToolFunction(
      'calculatorTool',
      'Performs calculations',
      schema
    );
    mockTool = createMockTool(mockToolFunction);
    const mockAgent = createMockAgent({
      name: 'Calculator Agent',
      tools: [mockTool],
    });
    service = new ApiAgentRuntimeService(mockSdk, mockAgent);
  });

  it('should invoke tool function with correct parameters', async () => {
    // Arrange
    const inputParams = { operation: 'add', a: 5, b: 3 };
    vi.mocked(mockToolFunction.invoke).mockResolvedValue({ result: 8 });

    // Act
    const result = await service.executeTool('calculatorTool', inputParams);

    // Assert
    expect(mockToolFunction.invoke).toHaveBeenCalledWith(inputParams);
    expect(result).toEqual({ result: 8 });
  });
});

// Helper functions at the bottom
function createMockSchema(): JSONSchema7 {
  return {
    type: 'object',
    properties: {},
  };
}

function createMockToolFunction(
  name: string,
  description: string,
  schema: JSONSchema7
): AgentToolFunction {
  return {
    name,
    description,
    getLlmSchema: vi.fn(() => schema),
    invoke: vi.fn(),
  };
}

function createMockTool(toolFunction: AgentToolFunction): AgentFrontendTool {
  const tool: Partial<AgentFrontendTool> = {
    createFunctions: vi.fn(() => [toolFunction]),
  };
  return tool as AgentFrontendTool;
}

function* createMinimalSseResponse() {
  const resultData = {
    response: {
      type: 'result',
      messages: [{ role: 'assistant', content: 'Response' }],
      cursor: 'test-cursor',
    },
  };
  yield `data: ${JSON.stringify(resultData)}`;
  yield 'data: [DONE]';
}
```

## 13. Target safe URLs in tests

### Problem

Naively constructing fake URLs such as 'https://fake-url.com' can cause us to leak data/traffic during tests. This is especially relevant when constructing CogniteClient for testing.

### Solution

When constructing fake URLs in tests, always target the .test top level domain, e.g. https://cognite.test. This is the recommended approach according to [RFC 2606](https://www.rfc-editor.org/rfc/rfc2606.html) and guarantees that we will not leak any traffic to the internet.

The recommended approach to create a CogniteClient for testing is:

```typescript
const mockSdk = new CogniteClient({
  appId: 'test-app-id',
  project: 'test-project',
  baseUrl: 'https://cognite.test',
  oidcTokenProvider: async () => 'mock-token',
});
```

This creates a CogniteClient targeting https://cognite.test which is a safe URL.

## Testing Checklist

Before committing tests, ensure:

- [ ] Tests follow Arrange-Act-Assert pattern
- [ ] Mocks are type-safe using vi.mocked() or vi.fn(() => ...)
- [ ] Async operations use waitFor or act()
- [ ] Helper functions are extracted to bottom of file
- [ ] Tests are isolated with beforeEach setup
- [ ] Complex return types have explicit type annotations
- [ ] URLs in tests use .test domain
- [ ] Context-dependent hooks use wrapper components
- [ ] Full interfaces are implemented in mocks
- [ ] Tests are focused and test one thing at a time
