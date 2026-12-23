<h1>
  <span class="headline">MEN Stack Debugging Lab</span>
  <span class="subhead">Exercise</span>
</h1>

**Learning objective:** By the end of this lab, you will be able to use error messages and the request flow to find and fix common MEN stack bugs.

## How the app should work

Service Desk has two resources:

| Model | Purpose | Relationship |
| --- | --- | --- |
| `Ticket` | Report an IT issue | References its owner (`User`) |
| `Article` | Share a solution or IT guide | Does not reference a user |

Both resources should support Create, Read, Update and Delete (CRUD).

Anyone can view tickets and articles. Only signed-in users can create them. A ticket can only be edited or deleted by its owner. Articles are shared, so any signed-in user can edit or delete an article.

## Your debugging process

For each bug:

1. Follow the steps to reproduce the problem.
2. Look at the browser and the terminal. Read the error message.
3. Find the part of the code responsible for the problem.
4. Make one small fix.
5. Repeat the action to check that your fix works.

Think about this flow:

**Link or form → Route → Controller → Model (if needed) → Response or EJS view**

> 💡 Do not search through every file at once. Start at the part of the request where things go wrong. Use the hints if you get stuck.

All 13 bugs have small fixes. Keep your authentication code and existing features intact. Use the sample data below; do not enter real IT credentials or private information.

## Part 1: Support Tickets

### Bug 1: The Tickets page does not open

Click **Tickets** in the navbar.

**Expected:** The Support Tickets page opens and says "No tickets yet."

**Problem:** The browser shows `Cannot GET /tickets`.

<details>
<summary>💡 Hint</summary>
<p>Compare the navbar link with the GET routes in <code>server.js</code>.</p>
</details>

- [ ] The Tickets page loads.

### Bug 2: The New Ticket page does not render

Click **New Ticket**.

**Expected:** A form with fields for Subject, Office / Location, and Description.

**Problem:** Express cannot find the view it was asked to render.

<details>
<summary>💡 Hint</summary>
<p>Find the controller connected to this GET route. Compare the path in <code>res.render()</code> with the files in <code>views/tickets/</code>.</p>
</details>

- [ ] The New Ticket form loads.

### Bug 3: Create Ticket sends the request to the wrong URL

Fill in the New Ticket form using this data:

| Field | Value |
| --- | --- |
| Subject | Printer not working |
| Office / Location | Manama Office |
| Description | The printer does not respond when we send a document. |

Click **Create Ticket**.

**Expected:** A POST request is sent to the correct ticket creation route.

**Problem:** The browser shows `Cannot POST /ticket`.

<details>
<summary>💡 Hint</summary>
<p>Look at the form's <code>action</code> and <code>method</code>, then find the route that creates a ticket in <code>server.js</code>.</p>
</details>

After fixing this bug, open the New Ticket form again and submit the same data. You will reach the next bug.

- [ ] The POST request now reaches the create controller.

### Bug 4: The ticket is not saved

Look at the error from your last submission after fixing Bug 3.

**Expected:** A new ticket is saved in MongoDB and appears on the Tickets page.

**Problem:** Mongoose reports that the required `subject` field is missing, even though you typed a subject into the form.

<details>
<summary>💡 Hint</summary>
<p>Check the terminal output for <code>req.body</code>. Compare the field names with the Ticket schema and the HTML form's <code>name</code> attributes.</p>
</details>

Open the New Ticket page again after fixing the bug and submit the data.

- [ ] A ticket titled "Printer not working" appears in the list.

### Bug 5: Express cannot find an existing ticket

Click **View Ticket** on the ticket you just created.

**Expected:** The Show page displays the ticket's details.

**Problem:** The app reports "Ticket not found."

<details>
<summary>💡 Hint</summary>
<p>Look at the ID in the browser URL. What is the parameter called in the GET route? Does the controller use the same property on <code>req.params</code>? Add a console log if you need to.</p>
</details>

- [ ] The Show page displays the subject, location and description.

### Bug 6: The owner is missing

Stay on the ticket's Show page.

**Expected:** "Reported by:" is followed by the username of the person who created the ticket.

**Problem:** The username is blank.

<details>
<summary>💡 Hint</summary>
<p>Inspect the populated ticket in the terminal. Compare the property names on the owner object with the EJS expression on the Show page. Remember that JavaScript is case-sensitive.</p>
</details>

- [ ] The creator's username is displayed.

### Bug 7: The Edit page does not render

Click **Edit**.

**Expected:** The Edit Ticket form opens with the ticket's current values already filled in.

**Problem:** EJS reports that `ticket` is not defined.

<details>
<summary>💡 Hint</summary>
<p>Compare the property name inside the data object passed to <code>res.render()</code> with the variable that the Edit view expects.</p>
</details>

- [ ] The Edit Ticket form loads with the correct data.

### Bug 8: Changes do not save

Change the description to:

`The printer is connected but still does not print.`

Click **Save Changes**.

**Expected:** You return to the Show page and see the updated description.

**Problem:** The browser shows `Cannot PATCH /tickets/...`.

<details>
<summary>💡 Hint</summary>
<p>Compare the Edit form's <code>_method</code> query parameter with the HTTP method used in the update route.</p>
</details>

After fixing it, open Edit again and submit your changes.

- [ ] The updated description appears.

### Bug 9: Delete does not work

Click **Delete** on the ticket's Show page.

**Expected:** You return to the Tickets page and the ticket is removed.

**Problem:** The browser shows `Cannot DELETE /tickets/...`.

<details>
<summary>💡 Hint</summary>
<p>Compare the URL in the Delete form with the DELETE route in <code>server.js</code>. The strings must match the same route pattern.</p>
</details>

After fixing it, open the original ticket and click Delete again.

- [ ] The ticket is deleted.

### 🎓 Check your work

Create a new ticket and test all four CRUD operations again. Leave at least one ticket in the database for your final tests.

Commit your work:

```bash
git add .
git commit -m "Fix ticket feature bugs"
```

<!-- Instructor: ask students to trace one of the requests from the form through the route and controller before starting Part 2. -->

## Part 2: Knowledge Base

The Knowledge Base is a shared collection of articles. Unlike tickets, articles do not have an owner.

### Bug 10: The Knowledge Base does not load

Click **Knowledge Base** in the navbar.

**Expected:** The page opens and says "No articles yet."

**Problem:** EJS reports that `articles` is not defined.

<details>
<summary>💡 Hint</summary>
<p>Start with the controller that renders the Index page. Check the variable the view receives.</p>
</details>

- [ ] The Knowledge Base list loads.

### Bug 11: The New Article form does not render

Click **New Article**.

**Expected:** A form with Title, Category, and Instructions.

**Problem:** EJS cannot find one of the partials used by this view.

<details>
<summary>💡 Hint</summary>
<p>Check the <code>include()</code> paths at the top of the New Article view. Compare them with the file names in <code>views/partials/</code>.</p>
</details>

- [ ] The New Article form loads.

### Bug 12: Create Article redirects to a missing page

Create an article using the following information:

| Field | Value |
| --- | --- |
| Title | Connect to the office Wi-Fi |
| Category | Networking |
| Instructions | Select the office network and follow the instructions from the IT team. |

Click **Create Article**.

**Expected:** The article is saved and you return to the Knowledge Base.

**Problem:** The browser shows `Cannot GET /article`.

Visit `http://localhost:3000/articles` directly. Is your article already there?

> 💡 A redirect error can happen *after* the database operation succeeds. Do not submit the same article again.

<details>
<summary>💡 Hint</summary>
<p>Look at the create controller and check the URL inside <code>res.redirect()</code>.</p>
</details>

- [ ] The first article exists. After the fix, creating a second article redirects to the Knowledge Base correctly.

### Bug 13: The Edit Article page does not open

Click **View Article** on the first article. Then click **Edit**.

**Expected:** The Edit Article form opens with the existing values filled in.

**Problem:** The browser shows `Cannot GET /articles/.../edit`.

<details>
<summary>💡 Hint</summary>
<p>Compare the link on the Show page with the GET route in <code>server.js</code>.</p>
</details>

- [ ] The Edit Article form opens.

### 🎓 Check your work

Edit an article, save it and check the new content. Then delete one article. Leave at least one article in the database for the final tests.

Commit your work:

```bash
git add .
git commit -m "Fix article feature bugs"
```

## Part 3: Final testing

Make sure the app works the way it should before submitting.

| Test | Done |
| --- | --- |
| Sign up, sign in, sign out and visit Dashboard | ☐ |
| Create, view, edit and delete a ticket | ☐ |
| Create, view, edit and delete an article | ☐ |
| The ticket's owner username is displayed | ☐ |

### Test with two users

1. Sign in as your first user. Create a ticket. Open its Show page and copy the URL.
2. Sign out. Sign up as a second user (for example, `sara`).
3. Visit the first user's ticket using its URL. You should be able to view it but not see Edit or Delete buttons.
4. Add `/edit` to the end of that ticket's URL. The app should tell you that only the owner can do this.
5. Open any existing article in Knowledge Base. You should be able to edit it, even though it was created by the first user.

### Submit

Push your fixes to your GitHub repository:

```bash
git status
git push
```

Make sure your commits are visible on GitHub.

Submit the link to your repository.
