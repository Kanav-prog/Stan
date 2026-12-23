export class Invalid extends Error{}
export function requireThat(ok,message){if(!ok)throw new Invalid(message)}
