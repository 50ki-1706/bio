- 用意されたライブラリのみ使用してください。もし実装上、ライブラリの追加が必要なのか場合は、ユーザーに確認をとってください。
- 必ずpnpmを使用してください。npmは使わないでください。
- スタイリングを行うときはからなずdesign-system skillを使用し、デザインシステムに沿ったデザインをしてください。

## react icon
- 必要なのかアイコンだけ随時importしてください。
例:
### NG
```typescript
import * as FaIcons from "react-icons/fa"
```

### OK
```typescript
import { FaInstagram } from "react-icons/fa"
```
