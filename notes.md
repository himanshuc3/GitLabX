## How extensions work


### Different isolated environments

- We have a host of different UI surfaces available at our disposal:s
    - Popup page
    - Sidepanel 
    - Devtools
    - Newtab
    - Options page (settings for extension)
    - Any UI injected in browser (via content-scripts)
- Different execution contexts are available apart from the above UIs:
    - Content-scripts: This is the only context where we have the access to the tab's web page document
        - can cause jank in the page, since it is running on the main thread
        - It has an isolated world i.e. separate JS globals, window, document 
    - Background-worker: As the name obviously suggests, we usually this is available as a separate headless worker running separate to the execution context of the tab
