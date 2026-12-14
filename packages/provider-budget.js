// Local authorization/reservation only. Does not call providers or estimate prices.
export function createBudget({limitMicros,providers=[]}){
 if(!Number.isSafeInteger(limitMicros)||limitMicros<0||!Array.isArray(providers))throw new TypeError('Invalid budget');
 const allowed=new Set(providers);let used=0;
 return {reserve(provider,amount){if(!allowed.has(provider))throw new Error('Provider denied');if(!Number.isSafeInteger(amount)||amount<0||amount>limitMicros-used)throw new RangeError('Budget exceeded');used+=amount;return used;},remaining:()=>limitMicros-used};
}
