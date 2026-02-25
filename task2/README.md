  Implemented Features
- Dynamic routing with loader and error handling.
- Course detail page uses useLoaderData and useParams.
- Course list sorting using query parameter ?sort=asc|desc with useSearchParams.
- Sorting toggle button updates the URL.

 useParams vs useSearchParams
useParams is used for dynamic path segments such as course IDs.
useSearchParams is used for query strings such as sorting and filtering options.

 URL Parameters vs Query Parameters
URL parameters are used for required resource identifiers.
Query parameters are used for optional features like sorting, filtering, and pagination.