import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { DatabaseProvider } from '@nozbe/watermelondb/DatabaseProvider';
import { database } from '../database';

ReactDOM.createRoot(document.getElementById('root')!).render(
   <React.StrictMode>
        <DatabaseProvider database={database}>
            <RouterProvider router={router} />
        </DatabaseProvider>
    </React.StrictMode>
);
