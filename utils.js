function timeouts() {
  let timeOuts;
  

  return function(fn,delay){
    clearTimeout(timeOuts)
    
    timeOuts = setTimeout(function(){
      fn()
    },delay)
    
  }
}
export let debounce = timeouts();


