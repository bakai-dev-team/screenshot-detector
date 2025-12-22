# capacitor-screenshot-detector

For screenshot detect

## Install

```bash
npm install capacitor-screenshot-detector
npx cap sync
```

## API

<docgen-index>

* [`start()`](#start)
* [`stop()`](#stop)
* [`isSupported()`](#issupported)
* [`addListener('screenshotTaken', ...)`](#addlistenerscreenshottaken-)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### start()

```typescript
start() => Promise<void>
```

Начать отслеживание скриншотов

--------------------


### stop()

```typescript
stop() => Promise<void>
```

Остановить отслеживание

--------------------


### isSupported()

```typescript
isSupported() => Promise<{ supported: boolean; }>
```

Проверка поддержки платформой

**Returns:** <code>Promise&lt;{ supported: boolean; }&gt;</code>

--------------------


### addListener('screenshotTaken', ...)

```typescript
addListener(eventName: 'screenshotTaken', listenerFunc: () => void) => Promise<void>
```

Событие скриншота

| Param              | Type                           |
| ------------------ | ------------------------------ |
| **`eventName`**    | <code>'screenshotTaken'</code> |
| **`listenerFunc`** | <code>() =&gt; void</code>     |

--------------------

</docgen-api>
