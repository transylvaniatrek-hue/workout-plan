# Google Sheet sync: one-time setup (about 5 minutes, on a computer)

The site sends each day's log to the **Workout log** Google Sheet in your Google Drive. A small script attached to that Sheet receives the logs.

## 1. Add the script to the Sheet

1. Open the **Workout log** Sheet:
   https://docs.google.com/spreadsheets/d/11ZynB0E5hwmvx23EA6igzTxibDuPcMpdXgl9NYKE4Es/edit
2. Click **Extensions → Apps Script**. A script editor opens in a new tab.
3. Delete everything in the editor, then paste in the whole of [`Code.gs`](Code.gs) from this folder.
4. On the line `const SYNC_KEY = "CHANGE-ME-to-a-long-random-phrase";`, replace the text between the quotes with your own secret, for example four random words like `granite-otter-lantern-switchback`. You'll type the same key on your phone.
5. Click the **Save** icon (💾).

## 2. Publish it as a web app

1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set:
   - Description: `workout log`
   - Execute as: **Me**
   - Who has access: **Anyone**. The site sends logs without signing in; your secret key is what stops anyone else from writing to the Sheet.
4. Click **Deploy**, then **Authorize access** and choose your Google account.
   Google warns that the app isn't verified, because it's your own script. Click **Advanced → Go to (project name) (unsafe)**, then **Allow**.
5. Copy the **Web app URL**. It ends in `/exec`.

To check it, open that URL in a browser. It should say *Workout log receiver is running.*

## 3. Connect your phone

1. Open the workout site on your phone and tap **⋯**.
2. Under **Google Sheet sync**, paste the Web app URL and type your key.
3. Tap **Save and test**. It should say *Connected ✓*.
4. Tap **Send all logs now** to send anything you've already logged.

From then on, every change you log is sent automatically within a few seconds. If you have no signal at the gym, it waits and sends later. The bottom of each day shows the sync status.

Do the same on any other device you log from.

## If you change the script later

Use **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. That keeps the same URL. Choosing "New deployment" again creates a new URL, which you'd have to paste into the phone again.
