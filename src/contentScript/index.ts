import { createCommitHistoryButton } from "../utils/commitHistory"



function addBrowseHistoryButton() {
  
}




(function init(){
  try{
    let intervalId  = null
    // const gitlabCommitPage = !/merge_requests[\w\-\/]*\/commits/.test(location.href)
    console.log('MR init')

    // if(!gitlabCommitPage) return
    console.log('gitlab commit history for MR')

    // NOTE: Probably an overkill, since this is loaded and not streamed in 
    // or mutated post reload
    // const observer = new MutationObserver((records,observer) => {
    //   // console.info('records', records,observer)
    //   for(const record of records){
    //     for(const node of record.addedNodes){
          
    //       if(node instanceof Element ){
    //         console.log('add to this node',node)
    //       }
    //     }
    //   }
      
    // })
    // observer.observe(document, { childList: true, subtree: true, attributes: true, });
    // window.addEventListener('beforeunload', () => {
    //   observer.disconnect()
    // })

    function getCTANodesInCommitHistory(){
      const els = document.getElementsByClassName('commit-actions')
      const commitCount = Number(document.querySelector('.js-commits-count')?.textContent) || 0
      if(commitCount === els.length){
        clearInterval(intervalId!)
        const prefixUrl = location.href.split('/-/')[0]
        for(const el of els){
          const commitSHA = el.querySelector('[data-clipboard-text]')?.getAttribute('data-clipboard-text')
          el.appendChild(createCommitHistoryButton(`${prefixUrl}/-/tree/${commitSHA}`))
        }
      }
      
    }
    getCTANodesInCommitHistory()
    intervalId = setInterval(getCTANodesInCommitHistory,5000)
    // window.addEventListener('DOMContentLoaded', getCTANodesInCommitHistory)

    // NOTE: Possibly attach visibilitychange event handler, for unmounting handlers in current page?
  }catch(err){
    console.error('MR init error', err);
  }
})()

// if (document.readyState === 'loading') {
//   document.addEventListener('DOMContentLoaded', () => {
//     init()
//   });
// } else {
//   init()
// }
