# is it sunday school dot com

## Getting Started

#### Clone this repo
```bash
npm clone https://github.com/run-time/is-it-sunday-school.git
cd is-it-sunday-school
```

#### Install package dependencies
```bash
npm install
npm run build
```

#### Configure Firebase locally and on Vercel

Copy `.env.example` to `.env.local` and fill in the Firebase Admin SDK values from a Firebase service account. Set the same values in Vercel under **Settings > Environment Variables** for the environments you deploy to. Set `FIREBASE_READ_UID` to the Auth user UID that should read the database.

In Firebase Realtime Database Rules, allow only that UID to read the `data` path and deny writes:

```json
{
	"rules": {
		"data": {
			".read": "auth != null && auth.uid === 'your-read-only-user-uid'",
			".write": false
		}
	}
}
```

The `/api/firebase-token` endpoint mints a token for this fixed UID. It is suitable for this public read-only data flow only when that UID has no write or privileged access; do not reuse it for protected user data.

#### Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the page running in dev mode with real-time updates

#### Deploy changes to Production

```bash
npm run build
npx vercel --prod
```
