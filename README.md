deployment link: [https://react19k-movie-app.netlify.app/]

# Movie Search App

A React application that allows users to search for movies and track trending searches using Appwrite as the backend.

## Features

- Search for movies using TMDB API
- View trending movie searches
- Responsive design with clean UI
- Real-time search with debouncing
- Error handling and loading states

## Tech Stack

- React
- TypeScript
- Appwrite (Backend as a Service)
- TMDB API
- Custom Hooks

## Best Practices Used

1. **Custom Hooks**: Separated reusable logic into custom hooks like `useDebounce`, `useFetchMovies`, and `useGetTrendingMovies`

2. **TypeScript**: Used TypeScript for better type safety and developer experience

3. **Error Handling**: Implemented proper error handling and loading states throughout the application

4. **Environment Variables**: Secured sensitive information using environment variables

5. **Component Structure**: Organized code into reusable components for better maintainability

6. **Responsive Design**: Ensured the application works well across different screen sizes

## Getting Started

1. Clone the repository
2. Install dependencies with `npm install`
3. Create a `.env` file with the following variables:
   ```
   VITE_APPWRITE_PROJECT_ID=your_project_id
   VITE_APPWRITE_ENDPOINT=your_endpoint
   VITE_APPWRITE_DATABASE_ID=your_database_id
   VITE_APPWRITE_COLLECTION_ID=your_collection_id
   VITE_TMDB_API_KEY
   ```
4. Run the development server with `npm run dev`
