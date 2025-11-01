## Improvements over time limit

- Add optimized specialties search and indexing
- Implement getter/setter for pagination/search query params FE
- Split off page into components
- Types for API errors
- Add accordion-style show more specialties functionality
- Add loading state spinner

## Deliverables

#### API

- Added support for query params for search and pagination
- Enabled full-text search on combined text columns, normal search over YOE and phone
- Implemented database-side pagination
- Implemented error-handling

#### DB

- Fixed docker-compose versioning issue for deploying containerized postgres
- Implemented postgres database integration
- Added indexes for search optimization on advocates table
- Cleanup legacy in-memory seed boilerplate

#### FE

- Implemented React useState app state handling
- Implemented pagination and query initialization
- Implemented API with server-side querying and filtering
- Implemented debounced search term and react-based state handling of query element
- added fetch loading state and error handling
- added tailwindcss styling and semantic html
- added QOL improvements like count, showing, reset search
