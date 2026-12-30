const fs = require('fs')
const name = fs.readdirSync('/input')[0]
const input = fs.readFileSync('/input/' + name)
const output = Buffer.alloc(input.length)
for (let index = 0; index < input.length; index++) {
  const byte = input[index]
  output[index] = byte >= 65 && byte <= 90 ? byte + 32 : byte >= 97 && byte <= 122 ? byte - 32 : byte
}
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', output)
