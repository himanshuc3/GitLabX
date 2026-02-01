import { createMyMergeRequestButton } from "../utils/commitHistory"

// function add

(function init(){
    // const intervalId = null
    console.log('my merge requests')
    const searchContainer = document.getElementsByClassName('vue-filtered-search-bar-container')[0]
    const username = document.querySelector('[data-track-label="new_mr"]')?.getAttribute('href')?.split("/")[1]
    console.log(username)
    const url = location.href + `/?sort=created_date&state=opened&author_username=${username}&first_page_size=20`

    searchContainer.appendChild(createMyMergeRequestButton(url))
    
})()

