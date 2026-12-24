# 게임 예제: 방치형 클리커
> 눌러서 골드를 모으고, 앱을 꺼도 골드가 쌓이는 게임. 성장과 저장을 익힌다.

## 규칙

- 버튼을 누르면 골드가 오른다.
- 골드로 **누르는 힘**과 **자동 수입**을 강화한다.
- 강화할수록 가격이 15%씩 오른다.
- 앱을 꺼 두어도 최대 8시간까지 골드가 쌓인다.

## 익히는 것

| 스크립트 | 역할 | 사용하는 개념 |
|---|---|---|
| `IdleData` | 저장할 값 | [클래스](class.html), [저장하기](save-data.html) |
| `NumberText` | 큰 수를 짧게 표시 | [함수](method.html) |
| `IdleGame` | 골드, 강화, 저장 | [앱의 상태](app-state.html) |
| `UpgradeButton` | 강화 버튼 하나 | [버튼](ui-button.html), [이벤트](event.html) |

## 1. 화면 만들기

1. Canvas에 골드 글자, 큰 버튼 하나, 강화 버튼 두 개를 만든다. (모두 TextMeshPro)
2. 빈 게임오브젝트 `IdleGame`을 만든다.

## 2. 저장할 값

```csharp file idle
using System;

[Serializable]
public class IdleData
{
    public double gold;
    public int tapLevel = 1;
    public int autoLevel;
    public long savedTicks;
}
```

`IdleData`는 게임오브젝트에 붙이지 않는다. 아래의 `IdleGame`이 `new IdleData()`로 만들어 쓴다.

골드는 `double`을 쓴다. `int`는 약 21억을 넘으면 값이 망가진다.

## 3. 큰 수 표시

```csharp file idle
public static class NumberText
{
    private static readonly string[] Units = { "", "K", "M", "B", "T" };

    // 1234 → 1.23K
    public static string Short(double number)
    {
        int unit = 0;
        while (number >= 1000 && unit < Units.Length - 1)
        {
            number /= 1000;
            unit++;
        }
        return unit == 0 ? number.ToString("F0") : number.ToString("F2") + Units[unit];
    }
}
```

`static` 클래스는 게임오브젝트에 붙이지 않는다. 다른 스크립트에서 `NumberText.Short(1234)`처럼 바로 쓴다.

## 4. 게임 진행

```csharp file idle
using System;
using TMPro;
using UnityEngine;

public class IdleGame : MonoBehaviour
{
    private const string SaveKey = "IdleSave";
    private const double MaxAwaySeconds = 8 * 60 * 60;

    [SerializeField] private TMP_Text goldText;

    private IdleData data = new IdleData();

    public event Action Changed;

    public double TapPower => data.tapLevel;
    public double GoldPerSecond => data.autoLevel * 2;
    public double TapPrice => GetPrice(10, data.tapLevel - 1);
    public double AutoPrice => GetPrice(50, data.autoLevel);

    private void Awake()
    {
        if (PlayerPrefs.HasKey(SaveKey))
        {
            data = JsonUtility.FromJson<IdleData>(PlayerPrefs.GetString(SaveKey));
            GiveAwayGold();
        }
    }

    private void Start()
    {
        Changed?.Invoke();
    }

    private void Update()
    {
        data.gold += GoldPerSecond * Time.deltaTime;
        goldText.text = NumberText.Short(data.gold);
    }

    // 큰 버튼의 On Click에 연결한다
    public void Tap()
    {
        data.gold += TapPower;
    }

    public void BuyTap()
    {
        if (Pay(TapPrice))
        {
            data.tapLevel++;
            Changed?.Invoke();
        }
    }

    public void BuyAuto()
    {
        if (Pay(AutoPrice))
        {
            data.autoLevel++;
            Changed?.Invoke();
        }
    }

    public bool CanPay(double price)
    {
        return data.gold >= price;
    }

    private bool Pay(double price)
    {
        if (!CanPay(price))
        {
            return false;
        }
        data.gold -= price;
        return true;
    }

    private double GetPrice(double basePrice, int level)
    {
        return Math.Floor(basePrice * Math.Pow(1.15, level));
    }

    private void GiveAwayGold()
    {
        TimeSpan away = DateTime.UtcNow - new DateTime(data.savedTicks, DateTimeKind.Utc);
        double seconds = Math.Min(Math.Max(away.TotalSeconds, 0), MaxAwaySeconds);
        data.gold += seconds * GoldPerSecond;
        data.savedTicks = DateTime.UtcNow.Ticks;   // 같은 시간을 두 번 주지 않는다
    }

    private void Save()
    {
        data.savedTicks = DateTime.UtcNow.Ticks;
        PlayerPrefs.SetString(SaveKey, JsonUtility.ToJson(data));
        PlayerPrefs.Save();
    }

    private void OnApplicationPause(bool paused)
    {
        if (paused)
        {
            Save();
        }
        else if (data.savedTicks > 0)
        {
            GiveAwayGold();
        }
    }

    private void OnApplicationQuit()
    {
        Save();
    }
}
```

## 5. 강화 버튼

버튼 두 개에 같은 스크립트를 붙이고 `kind`만 다르게 고른다.

```csharp file idle
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public enum UpgradeKind { Tap, Auto }

public class UpgradeButton : MonoBehaviour
{
    [SerializeField] private IdleGame game;
    [SerializeField] private UpgradeKind kind;
    [SerializeField] private Button button;
    [SerializeField] private TMP_Text label;

    private double Price => kind == UpgradeKind.Tap ? game.TapPrice : game.AutoPrice;

    private void Awake()
    {
        button.onClick.AddListener(Buy);
    }

    private void OnEnable()
    {
        game.Changed += Show;
    }

    private void OnDisable()
    {
        game.Changed -= Show;
    }

    private void Update()
    {
        button.interactable = game.CanPay(Price);
    }

    private void Buy()
    {
        if (kind == UpgradeKind.Tap)
        {
            game.BuyTap();
        }
        else
        {
            game.BuyAuto();
        }
    }

    private void Show()
    {
        string title = kind == UpgradeKind.Tap ? $"Tap {game.TapPower}" : $"Auto {game.GoldPerSecond}/s";
        label.text = $"{title}\n{NumberText.Short(Price)}";
    }
}
```

## 핵심 부분

| 부분 | 하는 일 |
|---|---|
| `Math.Pow(1.15, level)` | 강화할 때마다 가격을 15% 올린다 |
| `Math.Min(..., MaxAwaySeconds)` | 꺼 둔 시간을 8시간까지만 인정한다 |
| `Math.Max(..., 0)` | 시계를 과거로 돌려도 골드가 줄지 않게 한다 |
| `savedTicks`를 다시 저장 | 앱을 켤 때 `Awake`와 `OnApplicationPause`가 모두 실행돼도 한 번만 준다 |
| `Changed` | 강화했을 때만 버튼 글자를 다시 만든다 |

## 확인

- [ ] 누르면 골드가 오른다.
- [ ] 골드가 모자라면 강화 버튼이 눌리지 않는다.
- [ ] 자동 수입을 강화하면 가만히 있어도 오른다.
- [ ] 껐다 켜면 레벨이 그대로이고 골드가 늘어 있다.

처음부터 다시 하려면 메뉴의 **Edit > Clear All PlayerPrefs**를 누른다.

## 확장

| 과제 | 방법 |
|---|---|
| 강화 종류 늘리기 | 이름, 기본 가격, 효과를 [데이터 에셋](scriptable-object.html)으로 만든다 |
| 꺼 둔 동안의 보상 창 | [팝업과 화면 관리](ui-popup.html) |
| 광고 보고 보상 두 배 | [출시 준비](app-release.html)의 `IRewardAd` |
| 배터리 아끼기 | [프레임과 발열](perf-frame.html). 30프레임이면 충분하다 |

시간 조작을 완전히 막으려면 서버의 시각을 써야 한다.
