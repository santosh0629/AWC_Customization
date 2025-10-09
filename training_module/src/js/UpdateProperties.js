import appCtxService from 'js/appCtxService';

let exports = {};

export let DisableButton = function() {
  console.log("Your custom button has Clicked !!");
  //alert(alertMessage);

  appCtxService.registerCtx('ButtonClicked', true);
  //data.ButtonClicked.dbValue = false;
  setTimeout(() => {
    appCtxService.registerCtx('ButtonClicked', false);
  }, 5000);
};

export default exports = {
  DisableButton
};