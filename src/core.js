/**
 * Selects the mutually supported application protocol from a ClientHello ALPN list
 * and a server preference order.
 *
 * @param {string[]} clientProtocols - protocols offered by the client, in the
 *   order the client sent them (order is not used for selection).
 * @param {string[]} serverPreference - protocols the server supports, most
 *   preferred first.
 * @returns {string|null} the first protocol in serverPreference that is also in
 *   clientProtocols, or null if there is no overlap.
 */
export function negotiate(clientProtocols, serverPreference) {
  if (!Array.isArray(clientProtocols) || !Array.isArray(serverPreference)) {
    throw new TypeError('clientProtocols and serverPreference must be arrays');
  }
  const clientSet = new Set(clientProtocols);
  for (const proto of serverPreference) {
    if (clientSet.has(proto)) {
      return proto;
    }
  }
  return null;
}
