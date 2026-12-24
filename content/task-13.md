# 과제 13: 시간이 지나면 끝나는 버프
> 끝나는 시각을 기억해 남은 시간을 계산한다.

## 만들 것

5초 동안 공격력이 2배가 되는 버프다.

## 조건

- [ ] 지금 시각은 매개변수로 받는다.
- [ ] 버프가 없으면 배율은 1, 있으면 2다.
- [ ] 남은 시간은 0보다 작아지지 않는다.
- [ ] 버프 중에 다시 받으면 **그 시각부터** 5초로 바뀐다.

## 시작 코드

```csharp file
using UnityEngine;

public class Buff
{
    public void Begin(float now)
    {
        // 여기에 작성
    }

    public int GetMultiplier(float now)
    {
        // 여기에 작성
        return 0;
    }

    public float GetLeft(float now)
    {
        // 여기에 작성
        return 0f;
    }
}

public class BuffTask : MonoBehaviour
{
    private void Start()
    {
        Buff buff = new Buff();
        Debug.Log(buff.GetMultiplier(0f));
        buff.Begin(10f);
        Debug.Log(buff.GetMultiplier(12f));
        buff.Begin(13f);
        Debug.Log(buff.GetLeft(14f));
        Debug.Log(buff.GetMultiplier(16f));
        Debug.Log(buff.GetMultiplier(18f));
        Debug.Log(buff.GetLeft(20f));
        // 목표: 1, 2, 4, 2, 1, 0
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 남은 시간을 매번 줄이지 않는다. **끝나는 시각** 하나만 기억하면 된다.
- 끝나는 시각은 `now + 5`, 남은 시간은 `끝나는 시각 - now`다.

관련 페이지: [조합 2: 일정 시간마다 실행](combo-timer.html), [21일: 3주차 종합 - 스킬 시스템](fn-21.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class Buff
{
    private const float Duration = 5f;
    private float endTime;

    public void Begin(float now)
    {
        endTime = now + Duration;
    }

    public int GetMultiplier(float now)
    {
        return now < endTime ? 2 : 1;
    }

    public float GetLeft(float now)
    {
        return Mathf.Max(endTime - now, 0f);
    }
}

public class BuffTask : MonoBehaviour
{
    private void Start()
    {
        Buff buff = new Buff();
        Debug.Log(buff.GetMultiplier(0f));
        buff.Begin(10f);
        Debug.Log(buff.GetMultiplier(12f));
        buff.Begin(13f);
        Debug.Log(buff.GetLeft(14f));
        Debug.Log(buff.GetMultiplier(16f));
        Debug.Log(buff.GetMultiplier(18f));
        Debug.Log(buff.GetLeft(20f));
        // 출력: 1, 2, 4, 2, 1, 0
    }
}
```

</details>

## 더 해보기

- 실제 게임에서는 `Time.time`을 넣는다.
- 다시 받으면 남은 시간에 5초를 **더하는** 방식으로 바꾼다.
