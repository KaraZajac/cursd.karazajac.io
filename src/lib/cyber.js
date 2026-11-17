// Labels for the cyber-event catalog.
export const KIND = {
  ransomware: { label: 'Ransomware', short: 'Ransomware' },
  wiper: { label: 'Wiper / destructive malware', short: 'Wiper' },
  ddos: { label: 'DDoS', short: 'DDoS' },
  'supply-chain': { label: 'Supply-chain compromise', short: 'Supply chain' },
  intrusion: { label: 'Intrusion / espionage', short: 'Intrusion' },
  vulnerability: { label: 'Mass exploitation of a flaw', short: 'Exploited flaw' },
  sabotage: { label: 'Industrial sabotage', short: 'Sabotage' },
  hacktivism: { label: 'Hacktivism', short: 'Hacktivism' },
};
export const KIND_LANES = Object.entries(KIND).map(([id, k]) => ({ id, short: k.short, name: k.label }));
export const DISRUPTION = { outage: 'Took systems down', degraded: 'Partial disruption', possible: 'Could have disrupted' };
export const ACTOR = { state: 'State-linked', criminal: 'Criminal group', hacktivist: 'Hacktivists', insider: 'Insider', unknown: 'Not attributed' };
