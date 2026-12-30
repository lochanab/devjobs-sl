import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout'
import JobsPage from './pages/JobsPage'
import JobDetailPage from './pages/JobDetailPage'
import SavedPage from './pages/SavedPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <JobsPage /> },
      { path: 'jobs/:id', element: <JobDetailPage /> },
      { path: 'saved', element: <SavedPage /> },
    ],
  },
])