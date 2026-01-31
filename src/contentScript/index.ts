


function addBrowseHistoryButton() {
  
}




(function init(){
  try{
    const gitlabCommitPage = !/merge_requests[\w\-\/]*\/commits/.test(location.href)
    console.log('MR init')

    if(!gitlabCommitPage) return
    console.log('gitlab commit history for MR')

    // NOTE: Probably an overkill, since this is loaded and not streamed in 
    // or mutated post reload
    const observer = new MutationObserver((records,observer) => {
      console.info('records', records,observer)
      
    })
    observer.observe(document, { childList: true, subtree: true });
    window.addEventListener('beforeunload', () => {
      observer.disconnect()
    })

    // NOTE: Possibly attach visibilitychange event handler, for unmounting handlers in current page?
  }catch(err){
    console.error('MR init error', err);
  }
})()

