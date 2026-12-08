let localVault, revision, pending, sent, rootView, previous;
let desiredPage, activePage;
function navigateTracker(page) {
  desiredPage = page;
  if (!sent && activePage !== page) {
    activePage = page;
    postAction("navigate", page);
  }
}
const statusBox = document.getElementById("sync");
function localDay() {
  const now = new Date();
  return new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
}
function sendToHost(type, fields) {
  window.parent.postMessage({isStreamlitMessage:true, type:"streamlit:"+type, ...fields}, "*");
}
function postAction(action, data) {
  if (sent) return;
  sent = crypto.randomUUID();
  statusBox.textContent = action === "save" ? "Saving…" : "";
  sendToHost("setComponentValue",{dataType:"json",value:{action,data,revision,id:sent}});
}
function queueVault(data) {
  const serialized = JSON.stringify(data);
  if (serialized === previous) return;
  previous = serialized;
  if (sent) pending = data;
  else postAction("save",data);
}
window.addEventListener("message", event => {
  if (event.source !== window.parent || event.data.type !== "streamlit:render") return;
  const {snapshot, username, version, ack} = event.data.args;
  if (!rootView) {
    revision = version;
    activePage = desiredPage = event.data.args.page;
    localVault = {...snapshot, page:activePage, user:{email:username, displayName:snapshot.displayName}};
    previous = JSON.stringify({buckets:snapshot.buckets,transactions:snapshot.transactions,
      recurring:snapshot.recurring,displayName:snapshot.displayName});
    rootView = v.createRoot(document.getElementById("root"));
    rootView.render($.jsx(qE,{}));
  } else if (sent && ack === sent) {
    revision = version;
    sent = null;
    statusBox.textContent = "";
    if (pending) {
      const next = pending;
      pending = null;
      postAction("save",next);
    } else navigateTracker(desiredPage);
  }
});
new ResizeObserver(() => sendToHost("setFrameHeight",{height:Math.max(140,document.getElementById("root").offsetHeight+6)}))
  .observe(document.getElementById("root"));
sendToHost("componentReady",{apiVersion:1});
