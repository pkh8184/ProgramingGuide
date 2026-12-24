# 강화 상점
> 살 때마다 비싸지는 강화를 만든다.

## 동작

강화를 살 때마다 레벨이 1 오르고 가격이 1.5배가 된다.

## 가격 계산

```csharp file
using UnityEngine;

public class PriceExample : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(GetPrice(100, 1.5f, 0));
        Debug.Log(GetPrice(100, 1.5f, 1));
        Debug.Log(GetPrice(100, 1.5f, 2));
        Debug.Log(GetPrice(100, 1.5f, 10));
        // 출력: 100, 150, 225, 5767
    }

    private int GetPrice(int basePrice, float growth, int level)
    {
        return Mathf.RoundToInt(basePrice * Mathf.Pow(growth, level));
    }
}
```

10번 사면 57배가 넘는다. 배수를 조금만 바꿔도 뒤에서 크게 달라진다.

| 배수 | 10레벨 가격(처음 100) |
|---|---|
| 1.1 | 259 |
| 1.15 | 405 |
| 1.5 | 5767 |

## 작성 방법

`UpgradeButton.cs`

```csharp file shop
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class UpgradeButton : MonoBehaviour
{
    [SerializeField] private string upgradeName = "공격력";
    [SerializeField] private int basePrice = 100;
    [SerializeField] private float growth = 1.5f;
    [SerializeField] private int maxLevel = 10;
    [SerializeField] private Button button;
    [SerializeField] private TMP_Text label;
    [SerializeField] private ShopWallet wallet;

    private int level;

    private int Price => Mathf.RoundToInt(basePrice * Mathf.Pow(growth, level));

    private void OnEnable()
    {
        button.onClick.AddListener(Buy);
        wallet.Changed += Refresh;
        Refresh();
    }

    private void OnDisable()
    {
        button.onClick.RemoveListener(Buy);
        wallet.Changed -= Refresh;
    }

    private void Buy()
    {
        if (level < maxLevel && wallet.TrySpend(Price))
        {
            level++;
            Refresh();
        }
    }

    private void Refresh()
    {
        bool isMax = level >= maxLevel;
        label.text = isMax ? $"{upgradeName} 최대" : $"{upgradeName} {level + 1}\n{Price} 골드";
        button.interactable = !isMax && wallet.Gold >= Price;
    }
}
```

`ShopWallet.cs`

```csharp file shop
using System;
using UnityEngine;

public class ShopWallet : MonoBehaviour
{
    [SerializeField] private int gold = 500;

    public event Action Changed;
    public int Gold => gold;

    public bool TrySpend(int price)
    {
        if (gold < price)
        {
            return false;
        }
        gold -= price;
        Changed?.Invoke();
        return true;
    }
}
```

버튼마다 `UpgradeButton`을 하나씩 붙인다.

골드가 바뀌면 이벤트로 **모든** 버튼이 다시 그려진다. 하나를 사서 돈이 모자라면 다른 버튼도 꺼진다.

## 확인

- [ ] 돈이 모자라면 버튼이 눌리지 않는다.
- [ ] 최대 레벨에서 더 살 수 없다.
- [ ] 버튼을 두 개 놓아도 골드를 함께 쓴다.

## 주의할 점

- 레벨과 골드를 [저장](save-data.html)한다. 가격은 저장하지 않고 계산한다.
- `int`는 약 21억까지다. 방치형처럼 수가 커지면 `double`을 쓴다. [방치형 클리커](make-idle.html)를 본다.
