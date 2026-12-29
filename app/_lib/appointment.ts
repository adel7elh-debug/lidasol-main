// Wall time is always Moroccan, including for visitors outside Morocco.
export function moroccoMinute(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone:"Africa/Casablanca", year:"numeric",month:"2-digit",day:"2-digit",
    hour:"2-digit",minute:"2-digit",hourCycle:"h23"
  }).formatToParts(now);
  const val = (key:string)=>parts.find(p=>p.type===key)?.value;
  return val("year")+"-"+val("month")+"-"+val("day")+"T"+val("hour")+":"+val("minute");
}

export function validSlot(slot:string) {
  if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(slot) || slot<=moroccoMinute())return false;
  const t=Date.parse(slot+":00Z");
  if(!Number.isFinite(t) || new Date(t).toISOString().slice(0,16)!==slot)return false;
  // Skip nonexistent local times when the clock advances.
  return [0,1].some(hours=>moroccoMinute(new Date(t-hours*3600000))===slot);
}
export function slotLabel(slot:string){
  return slot.slice(0,10).split("-").reverse().join("/")+" à "+slot.slice(11)+" (heure du Maroc)";
}
