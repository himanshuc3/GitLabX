interface CommitContext {
  org: string
  project: string
  commit: string
}

export const createCommitHistoryButton = (
  url:string,
  buttonText: string = 'History'
): HTMLButtonElement => {
  const button = document.createElement('button')
  button.textContent = buttonText

  button.addEventListener('click', () => {
  
    window.open(url, '_blank')
  })

  return button
}

export const createMyMergeRequestButton = (
  url:string,
  buttonText: string = 'My Requests'
): HTMLButtonElement => {
  const button = document.createElement('button')
  button.textContent = buttonText

  button.addEventListener('click', () => {
    window.location.href = url
  })

  return button
}
