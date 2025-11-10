WellFit — Firebase Edition (Vite + React)
========================================

Ready to deploy (no terminal required):
1. Download and extract this package.
2. Upload all files to your GitHub repo (Add file -> Upload files -> Commit).
3. On Vercel, Import Project -> choose the GitHub repo -> Deploy.
4. The firebaseConfig.js already contains your Firebase project keys you provided.
   - For production, you might move these to environment variables.
5. After deploy, test Register / Login. Users are stored in Firebase Authentication and Firestore (users collection).

Notes:
- To enable PayPal later, add server endpoints and adjust the frontend.
- This is a starter prototype; feel free to ask me to add features or harden security.
