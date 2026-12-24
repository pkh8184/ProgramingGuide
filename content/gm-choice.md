# 셋 중 하나 고르기
> 레벨이 오르면 무작위 강화 세 개를 보여 준다.

## 동작

게임이 멈추고 서로 다른 강화 세 개가 나온다. 하나를 누르면 적용되고 게임이 이어진다.

## 작성 방법

`UpgradeData.cs`

```csharp file choice
using UnityEngine;

public enum UpgradeKind { Attack, Speed, MaxHp }

[CreateAssetMenu(menuName = "게임/강화")]
public class UpgradeData : ScriptableObject
{
    public string title;
    public string info;
    public UpgradeKind kind;
    public float amount;
}
```

`ChoicePanel.cs`

```csharp file choice
using System;
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.UI;
using Random = UnityEngine.Random;

public class ChoicePanel : MonoBehaviour
{
    [SerializeField] private GameObject panel;
    [SerializeField] private Button[] buttons;
    [SerializeField] private List<UpgradeData> upgrades;

    public event Action<UpgradeData> Chosen;

    private void Awake()
    {
        panel.SetActive(false);
    }

    public void Open()
    {
        List<UpgradeData> picked = PickDifferent(buttons.Length);
        for (int i = 0; i < buttons.Length; i++)
        {
            buttons[i].gameObject.SetActive(i < picked.Count);
            if (i < picked.Count)
            {
                Fill(buttons[i], picked[i]);
            }
        }
        panel.SetActive(true);
        Time.timeScale = 0f;
    }

    private void Fill(Button button, UpgradeData upgrade)
    {
        button.GetComponentInChildren<TMP_Text>().text = $"{upgrade.title}\n{upgrade.info}";
        button.onClick.RemoveAllListeners();       // 지난번 강화를 지운다
        button.onClick.AddListener(() => Choose(upgrade));
    }

    private void Choose(UpgradeData upgrade)
    {
        panel.SetActive(false);
        Time.timeScale = 1f;
        Chosen?.Invoke(upgrade);
    }

    private List<UpgradeData> PickDifferent(int count)
    {
        List<UpgradeData> left = new List<UpgradeData>(upgrades);   // 복사본에서 뺀다
        List<UpgradeData> result = new List<UpgradeData>();
        while (result.Count < count && left.Count > 0)
        {
            int index = Random.Range(0, left.Count);
            result.Add(left[index]);
            left.RemoveAt(index);
        }
        return result;
    }
}
```

뽑은 것을 복사한 목록에서 빼기 때문에 같은 강화가 두 번 나오지 않는다.

`UpgradeReceiver.cs`: 플레이어에 붙인다.

```csharp file choice
using UnityEngine;

public class UpgradeReceiver : MonoBehaviour
{
    [SerializeField] private ChoicePanel choicePanel;
    [SerializeField] private float attack = 10f;
    [SerializeField] private float speed = 5f;
    [SerializeField] private float maxHp = 100f;

    private void OnEnable()
    {
        choicePanel.Chosen += Apply;
    }

    private void OnDisable()
    {
        choicePanel.Chosen -= Apply;
    }

    private void Apply(UpgradeData upgrade)
    {
        switch (upgrade.kind)
        {
            case UpgradeKind.Attack:
                attack += upgrade.amount;
                break;
            case UpgradeKind.Speed:
                speed += upgrade.amount;
                break;
            case UpgradeKind.MaxHp:
                maxHp += upgrade.amount;
                break;
        }
    }
}
```

[레벨업](gm-level.html)의 `LeveledUp` 이벤트에서 `Open()`을 실행한다.

## 확인

- [ ] 세 개가 모두 다르다.
- [ ] 두 번째로 열었을 때 이전 강화가 함께 적용되지 않는다.
- [ ] 강화가 두 개뿐이어도 오류가 나지 않는다.

## 주의할 점

- 한 번에 두 레벨이 오르면 창이 두 번 열려야 한다. 열 횟수를 세어 두고 하나씩 연다.
- 무엇이 얼마나 오르는지 숫자로 적는다. "강해진다"만으로는 고를 수 없다.
