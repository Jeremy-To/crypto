# 🔧 MetaMask Connection Troubleshooting

## Current Issue: "Could not fetch chain ID"

### 🧪 **Step-by-Step Debugging**

#### 1. **Test Basic Connection**
Open your browser console (F12) and run:
```javascript
fetch('http://localhost:8545', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    jsonrpc: '2.0',
    method: 'eth_chainId',
    params: [],
    id: 1
  })
})
.then(response => response.json())
.then(data => {
  console.log('✅ Success:', data);
  console.log('Chain ID (hex):', data.result);
  console.log('Chain ID (decimal):', parseInt(data.result, 16));
})
.catch(error => {
  console.error('❌ Error:', error);
});
```

#### 2. **MetaMask Settings to Check**

##### **Network Configuration:**
```
Network Name: Hardhat Local
New RPC URL: http://localhost:8545
Chain ID: 31337
Currency Symbol: ETH
Block Explorer URL: (leave empty)
```

##### **Common Issues & Fixes:**

1. **HTTPS/HTTP Mismatch**
   - Use `http://` not `https://`
   - Some browsers block mixed content

2. **CORS Issues**
   - Our Hardhat server allows CORS
   - Try incognito/private browsing mode

3. **MetaMask Cache**
   - Settings → Advanced → Reset Account
   - Clear browser cache
   - Restart MetaMask extension

4. **Browser Extensions**
   - Disable ad blockers temporarily
   - Try different browser

#### 3. **Alternative Connection Methods**

##### **Option A: Use 127.0.0.1 instead of localhost**
```
RPC URL: http://127.0.0.1:8545
```

##### **Option B: Different Port**
Let's try port 7545:
```bash
npx hardhat node --hostname 0.0.0.0 --port 7545
```
Then use: `http://localhost:7545`

##### **Option C: Force localhost binding**
```bash
npx hardhat node --hostname 127.0.0.1 --port 8545
```

#### 4. **Verify Blockchain is Running**
The blockchain should show:
- `Started HTTP and WebSocket JSON-RPC server at http://...`
- List of 20 accounts with 1000 ETH each
- Continuous "Mined empty block" messages

#### 5. **Expected Results**
- **Chain ID**: `31337` (0x7a69 in hex)
- **Test Account**: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- **Balance**: 1000 ETH

## 🚨 **If Still Not Working**

Try this emergency fallback - start Ganache CLI:
```bash
npm install -g @ganache/cli
ganache --host 127.0.0.1 --port 8545 --deterministic
```

This usually has better compatibility with MetaMask.
