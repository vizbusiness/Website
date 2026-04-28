# API Layer with TanStack Query

This directory contains a complete API layer setup using TanStack Query for data fetching, caching, and state management.

## Structure

```
src/api/
├── endpoint.js              # API endpoints configuration
├── queryClient.js           # TanStack Query client configuration
├── services/                # API service functions
│   ├── contactService.js    # Contact-related API calls
│   ├── betaService.js       # Beta program API calls
│   ├── newsletterService.js # Newsletter API calls
│   └── index.js            # Service exports
├── hooks/                   # React Query hooks
│   ├── useContactQueries.js    # Contact query hooks
│   ├── useBetaQueries.js       # Beta program query hooks
│   ├── useNewsletterQueries.js # Newsletter query hooks
│   └── index.js                # Hook exports
├── examples/                # Example components
│   ├── ContactFormExample.jsx
│   ├── BetaJoinExample.jsx
│   ├── NewsletterExample.jsx
│   └── index.js
└── index.js                 # Main API exports
```

## Features

- ✅ **TanStack Query Integration**: Complete setup with QueryClient and ReactQueryDevtools
- ✅ **Service Layer**: Clean separation of API logic
- ✅ **Custom Hooks**: Reusable query and mutation hooks
- ✅ **Error Handling**: Comprehensive error handling and retry logic
- ✅ **Caching**: Intelligent caching with stale time and garbage collection
- ✅ **TypeScript Ready**: Easy to convert to TypeScript
- ✅ **Example Components**: Ready-to-use example components

## Usage

### 1. Basic Setup (Already Done)

The QueryClient is already set up in `main.jsx` with the provider wrapping your app.

### 2. Using Query Hooks

```jsx
import { useSendContactMessage, useContactMessages } from '../api/hooks/useContactQueries.js';

function ContactForm() {
  const sendMessageMutation = useSendContactMessage();
  
  const handleSubmit = async (formData) => {
    try {
      await sendMessageMutation.mutateAsync(formData);
      // Success handling
    } catch (error) {
      // Error handling
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Your form fields */}
      <button disabled={sendMessageMutation.isPending}>
        {sendMessageMutation.isPending ? 'Sending...' : 'Send'}
      </button>
    </form>
  );
}
```

### 3. Using Mutation Hooks

```jsx
import { useJoinBetaProgram } from '../api/hooks/useBetaQueries.js';

function BetaJoinForm() {
  const joinBetaMutation = useJoinBetaProgram();
  
  const handleJoin = async (userData) => {
    await joinBetaMutation.mutateAsync(userData);
  };

  return (
    <button 
      onClick={() => handleJoin(userData)}
      disabled={joinBetaMutation.isPending}
    >
      {joinBetaMutation.isPending ? 'Joining...' : 'Join Beta'}
    </button>
  );
}
```

### 4. Available Hooks

#### Contact Hooks
- `useSendContactMessage()` - Send contact message mutation
- `useContactMessages(params)` - Get contact messages query

#### Beta Program Hooks
- `useJoinBetaProgram()` - Join beta program mutation
- `useBetaProgramStatus(userId)` - Get beta program status query

#### Newsletter Hooks
- `useSubscribeToNewsletter()` - Subscribe to newsletter mutation
- `useUnsubscribeFromNewsletter()` - Unsubscribe from newsletter mutation
- `useNewsletterSubscribers(params)` - Get newsletter subscribers query

### 5. Mutation States

All mutation hooks provide these states:
- `isPending` - Mutation is in progress
- `isError` - Mutation failed
- `isSuccess` - Mutation succeeded
- `error` - Error object if mutation failed
- `data` - Response data if mutation succeeded

### 6. Query States

All query hooks provide these states:
- `data` - Query data
- `isLoading` - Initial loading state
- `isFetching` - Any fetching state (including refetch)
- `isError` - Query failed
- `error` - Error object
- `refetch` - Function to manually refetch

## Configuration

### Query Client Settings

The QueryClient is configured with:
- **Stale Time**: 5 minutes
- **Garbage Collection Time**: 10 minutes
- **Retry Logic**: Smart retry for network errors, no retry for 4xx errors
- **Refetch on Window Focus**: Disabled

### API Configuration

- **Base URL**: Configurable via environment variables
- **Timeout**: 10 seconds
- **Headers**: JSON content type and accept headers

## Environment Variables

Set your API base URL in your environment:

```bash
REACT_APP_API_BASE_URL=http://your-api-url.com
```

## Development Tools

React Query Devtools are included and will show in development mode. You can:
- View all queries and their states
- Inspect cache data
- Manually trigger refetches
- View query keys and dependencies

## Error Handling

All services include comprehensive error handling:
- Network errors are caught and re-thrown with meaningful messages
- HTTP status codes are checked
- Response parsing errors are handled gracefully

## Caching Strategy

- Queries are cached for 5 minutes by default
- Mutations invalidate related queries automatically
- Manual cache invalidation is available through query keys

## Best Practices

1. **Use the provided hooks** instead of calling services directly
2. **Handle loading and error states** in your components
3. **Use query keys consistently** for proper cache management
4. **Leverage optimistic updates** for better UX
5. **Use the DevTools** for debugging and development

## Example Components

Check the `examples/` directory for complete working examples of how to use each hook in real components.
