# 버그 8: 구독을 해제하지 않음
> 창을 열 때마다 알림이 한 번씩 더 나온다.

## 증상

상점 창을 처음 열고 골드를 얻으면 정상이다. 닫았다가 다시 열면 같은 문구가 두 번 나온다. 세 번째에는 세 번 나온다.

## 문제 코드

창을 여닫는 상황을 Console에서 볼 수 있게 줄였다.

```csharp file
using System;
using UnityEngine;

public class Wallet
{
    public event Action<int> Changed;

    public void Earn(int amount)
    {
        Changed?.Invoke(amount);
    }
}

public class ShopView
{
    private readonly Wallet wallet;

    public ShopView(Wallet wallet)
    {
        this.wallet = wallet;
    }

    public void Show()
    {
        wallet.Changed += ShowGold;
    }

    public void Hide()
    {
        Debug.Log("닫음");
    }

    private void ShowGold(int amount)
    {
        Debug.Log($"골드 +{amount}");
    }
}

public class ShopTest : MonoBehaviour
{
    private void Start()
    {
        Wallet wallet = new Wallet();
        ShopView shop = new ShopView(wallet);

        shop.Show();
        shop.Hide();
        shop.Show();
        wallet.Earn(10);
        // 목표: 닫음, 골드 +10
        // 출력: 닫음, 골드 +10, 골드 +10
    }
}
```

## 확인하는 방법

- 같은 문구가 **몇 번 열었을 때 몇 번** 나오는지 센다. 연 횟수와 같으면 구독이 쌓이는 것이다.
- `+=`를 검색해 하나씩 짝이 되는 `-=`가 있는지 확인한다.

<details class="answer"><summary>힌트 보기</summary>

- `+=`는 "이미 등록했는지" 확인하지 않는다. 두 번 등록하면 두 번 실행된다.
- `Show`에서 한 일을 `Hide`에서 되돌리고 있는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`Show`를 두 번 실행해 `ShowGold`가 두 번 등록되었다. `Hide`에서 `-=`로 뺀다.

```csharp file
using System;
using UnityEngine;

public class Wallet
{
    public event Action<int> Changed;

    public void Earn(int amount)
    {
        Changed?.Invoke(amount);
    }
}

public class ShopView
{
    private readonly Wallet wallet;

    public ShopView(Wallet wallet)
    {
        this.wallet = wallet;
    }

    public void Show()
    {
        wallet.Changed += ShowGold;
    }

    public void Hide()
    {
        wallet.Changed -= ShowGold;
        Debug.Log("닫음");
    }

    private void ShowGold(int amount)
    {
        Debug.Log($"골드 +{amount}");
    }
}

public class ShopTest : MonoBehaviour
{
    private void Start()
    {
        Wallet wallet = new Wallet();
        ShopView shop = new ShopView(wallet);

        shop.Show();
        shop.Hide();
        shop.Show();
        wallet.Earn(10);
        // 출력: 닫음, 골드 +10
    }
}
```

</details>

## 컴포넌트에서 짝을 맞추는 자리

| 등록하는 곳 | 해제하는 곳 | 쓰는 때 |
|---|---|---|
| `OnEnable` | `OnDisable` | 껐다 켜는 창, 풀에서 꺼내는 게임오브젝트 |
| `Start` 또는 `Awake` | `OnDestroy` | 꺼져 있어도 계속 알림을 받아야 할 때 |

`OnEnable`에서 등록하고 `OnDestroy`에서 해제하면 이 문제와 똑같이 쌓인다. **짝이 되는 자리**를 쓴다.

## 같은 실수가 나는 곳

- `static` 이벤트: 장면을 바꿔도 남는다. 없어진 UI를 부르다가 `MissingReferenceException`이 난다.
- 버튼: 창을 열 때마다 `onClick.AddListener`를 실행하면 한 번 눌러도 여러 번 산다.
- 람다로 등록: `+= x => Show(x)`는 똑같이 적어도 `-=`로 빠지지 않는다. 이름 있는 함수로 등록한다.
