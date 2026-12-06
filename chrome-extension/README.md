# chrome-extension

A Manifest V3 extension for Chrome and Edge.

| Part | Job |
| --- | --- |
| Capture scripts | Pick up the caption track, video details and playback time from the YouTube page |
| Frame gate | Compares sampled frames and only lets through a new one when the picture has really changed and settled |
| Background worker | Sends captions and frames to the backend, retrying when a send fails |
| Session sync | Reuses the sign-in from the website |
| Popup | Shows the current video, the answer, status lines and follow-up questions |
| Answer client | Reads the streamed answer from the backend |

The extension ships with automated tests for caption capture and the frame gate.

The source for this folder is private.
