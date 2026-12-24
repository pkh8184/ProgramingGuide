# 콤보
> 끊기지 않고 맞힌 횟수로 보너스를 준다.

## 동작

맞힐 때마다 1씩 오르고, 2초 동안 맞히지 못하면 0이 된다.

## 작성 방법

규칙은 게임오브젝트와 나눠 둔다. 시각을 밖에서 받으므로 바로 시험할 수 있다.

```csharp file
using UnityEngine;

public class ComboCounter
{
    private const float KeepTime = 2f;
    private float endTime;
    private int count;

    public int Hit(float now)
    {
        count = GetCount(now) + 1;
        endTime = now + KeepTime;
        return count;
    }

    public int GetCount(float now)
    {
        return now <= endTime ? count : 0;
    }

    public float GetBonus(float now)
    {
        return 1f + Mathf.Min(GetCount(now) / 10, 5) * 0.2f;   // 10콤보마다 20%, 최대 2배
    }
}

public class ComboTest : MonoBehaviour
{
    private void Start()
    {
        ComboCounter combo = new ComboCounter();
        Debug.Log(combo.Hit(0f));
        Debug.Log(combo.Hit(1.5f));
        Debug.Log(combo.Hit(3f));
        Debug.Log(combo.GetCount(6f));
        Debug.Log(combo.Hit(6f));
        // 출력: 1, 2, 3, 0, 1
    }
}
```

`GetCount(now) / 10`은 정수끼리 나누어 소수점 아래를 버린다. 19콤보는 1이 된다.

## 화면에 보여 주기

```csharp file
using TMPro;
using UnityEngine;

public class ComboLabel : MonoBehaviour
{
    [SerializeField] private TMP_Text label;

    public void Show(int count)
    {
        label.gameObject.SetActive(count >= 2);
        label.text = $"{count} 콤보";
        transform.localScale = Vector3.one * 1.4f;     // 커졌다가 돌아온다
    }

    private void Update()
    {
        transform.localScale = Vector3.MoveTowards(transform.localScale, Vector3.one, 3f * Time.deltaTime);
    }
}
```

`ComboLabel`은 글자의 **부모**에 붙인다. 글자에 직접 붙이면 글자가 꺼질 때 스크립트도 멈춘다.

## 숫자 정하기

| 게임 | 유지 시간 |
|---|---|
| 빠른 액션, 탭 게임 | 1~1.5초 |
| 적을 찾아다니는 게임 | 3~5초 |
| 퍼즐 | 시간 대신 연속 성공으로 센다 |

## 확인

- [ ] 1콤보는 표시하지 않는다.
- [ ] 끊기면 글자가 사라진다. `Update`에서 `GetCount`를 확인해 `Show(0)`을 실행한다.

## 주의할 점

- 보너스에 최대치를 둔다. 없으면 잘하는 사람의 점수가 끝없이 커진다.
