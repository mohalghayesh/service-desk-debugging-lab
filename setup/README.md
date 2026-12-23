<h1>
  <span class="headline">MEN Stack Debugging Lab</span>
  <span class="subhead">Setup</span>
</h1>

## 1. Clone the starter code

If you have already cloned the starter code and opened the project in VS Code, continue to step 2.

<!-- Instructor: publish service-desk-starter as a GitHub repository. Replace REPLACE_WITH_STARTER_REPO_URL below with its clone URL before sharing this lab. -->

Open Git Bash (Windows) or Terminal (Mac). Navigate to the folder where you keep your labs.

Clone the starter repository using the link provided by your instructor:

```bash
git clone REPLACE_WITH_STARTER_REPO_URL service-desk-debugging-lab
cd service-desk-debugging-lab
code .
```

Replace `REPLACE_WITH_STARTER_REPO_URL` with the starter repository's HTTPS clone URL.

## 2. Install the dependencies

```bash
npm i
```

## 3. Set up your environment variables

Create a copy of `.env.example` called `.env`:

```bash
cp .env.example .env
```

Open `.env`. It should contain:

```env
MONGODB_URI=
SESSION_SECRET=
```

- **MONGODB_URI:** Add your own MongoDB connection URI. Use a new database for this lab, such as `service-desk-lab`. If you're using local MongoDB, make sure it is running. For example, a local URI could be `mongodb://127.0.0.1:27017/service-desk-lab`.
- **SESSION_SECRET:** Generate a random string in your terminal:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated string and paste it after `SESSION_SECRET=`.

> ⚠️ Do not commit your `.env` file or share your secret key.

## 4. Create your own Git history

Before removing the existing Git history, run:

```bash
pwd
git status
```

Make sure you are inside the cloned **service-desk-debugging-lab** folder.

Remove the starter repository's Git history and initialize a new repository:

```bash
rm -rf .git
git init
```

Check that Git is ignoring your `.env` file:

```bash
git check-ignore .env
```

You should see `.env` in the output. If you don't, stop and check your `.gitignore` before continuing.

```bash
git add .
git commit -m "Add starter code"
git branch -M main
```

> 💡 We commit the broken app first so we have a record of what it looked like before debugging.

## 5. Connect your repo to GitHub

1. Sign in to [GitHub](https://github.com).
2. Create a new repository named `service-desk-debugging-lab`.
3. Keep the repository empty. Do not add a README, license, or gitignore.
4. Copy the repository's HTTPS URL.

Add your new remote and push the starter code. Replace `YOUR-USERNAME` with your GitHub username (or use the HTTPS URL from step 4).

```bash
git remote add origin https://github.com/YOUR-USERNAME/service-desk-debugging-lab.git
git push -u origin main
```

Refresh your GitHub page. Confirm that your files are there but `.env` is not.

## 6. Start and test the app

```bash
nodemon server.js
```

If you do not have nodemon installed, you can use `npx nodemon server.js`.

Wait until you see the server and MongoDB connection messages in the terminal.

Open [http://localhost:3000](http://localhost:3000).

Before debugging, check the features below:

- [ ] The homepage loads.
- [ ] You can sign up as a new user (for example, `fatima`).
- [ ] You can visit the Dashboard.
- [ ] You can sign out.
- [ ] You can sign in again.

The authentication code is working. **There are no intentional bugs in sign-up, sign-in, sign-out or the Dashboard.**

If any of these steps fail, check your setup and environment variables before starting the exercise.

<!-- Instructor: pause here to confirm everyone can sign in and connect to MongoDB. -->

Leave yourself signed in.

[Continue to the exercise](../exercise/README.md)
