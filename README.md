# tls-alpn-negotiate-utils

Selects the mutually supported application protocol from a ClientHello ALPN list and a server preference order.

## Usage

```js
import { negotiate } from 'tls-alpn-negotiate-utils';

const clientProtocols = ['h2', 'http/1.1'];
const serverPreference = ['http/1.1', 'h2'];

const selected = negotiate(clientProtocols, serverPreference);
console.log(selected); // 'http/1.1'
```

`negotiate(clientProtocols, serverPreference)` returns the first protocol in
`serverPreference` that also appears in `clientProtocols`, or `null` if there is no
overlap. It throws a `TypeError` if either argument is not an array.

## Why this exists

ALPN negotiation is a small decision with one important rule: the server's preference
order decides, not the client's. A client sends its list in its own order, but the
server is the one that picks. Getting that backwards is easy when the lists are short
and the result happens to be the same — until a client offers a protocol the server
supports but ranks lower, and the wrong protocol is selected.

This library makes the server's preference the single source of truth. It also treats
protocol names as exact strings: no case folding, no trimming, no normalisation. ALPN
protocol identifiers are byte strings on the wire, and quietly changing them would
hide interoperability bugs rather than surface them.

## Edge case to know about

If both sides offer no common protocol, `negotiate` returns `null`. That is a normal,
valid outcome — the caller decides whether to close the connection or fall back. The
function does not throw in that case, and it does not fall back to a default protocol
on its own.

## Performance

The window keeps a bounded buffer, so `push` is constant time and memory does not
grow with the length of the stream. `peak` and `trough` are linear in the window
size, which is the trade that keeps `push` cheap.

## Limitations

Values are coerced to floats, so very large integers lose precision. If you need
exact integer aggregates over a window, this is the wrong tool.

