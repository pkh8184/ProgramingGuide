# 과제 37: 기한이 있는 우편함
> 시각을 비교해 받을 수 있는 우편만 받는다.

## 만들 것

지금은 3월 10일 오전 9시로 정한다. 실제 시각을 쓰면 실행할 때마다 결과가 달라져 확인할 수 없다.

| 우편 | 골드 | 기한 | 결과 |
|---|---|---|---|
| 점검 보상 | 100 | 3월 12일 9시 | 받음 |
| 출석 보상 | 500 | 3월 10일 0시 | 기한 지남 |
| 이벤트 | 200 | 3월 10일 18시 | 받음 |

## 조건

- [ ] 기한이 지난 우편을 먼저 지우고, 몇 개를 지웠는지 알려 준다.
- [ ] 남은 시간이 하루 이상이면 `2일`, 하루보다 짧으면 `9시간`으로 표시한다.
- [ ] 모두 받기를 두 번 해도 골드는 한 번만 받는다.

## 시작 코드

```csharp file
using System;
using System.Collections.Generic;
using UnityEngine;

public class Mail
{
    public string title;
    public int gold;
    public DateTime expireTime;
}

public class MailTask : MonoBehaviour
{
    private readonly List<Mail> mails = new List<Mail>
    {
        new Mail { title = "점검 보상", gold = 100, expireTime = new DateTime(2026, 3, 12, 9, 0, 0) },
        new Mail { title = "출석 보상", gold = 500, expireTime = new DateTime(2026, 3, 10, 0, 0, 0) },
        new Mail { title = "이벤트", gold = 200, expireTime = new DateTime(2026, 3, 10, 18, 0, 0) },
    };

    private void Start()
    {
        DateTime now = new DateTime(2026, 3, 10, 9, 0, 0);
        RemoveExpired(now);
        ShowMails(now);
        Debug.Log($"골드 {ReceiveAll()}");
        Debug.Log($"골드 {ReceiveAll()}");
        // 목표: 지난 우편 1개, 점검 보상 2일, 이벤트 9시간, 골드 300, 골드 0
    }

    private void RemoveExpired(DateTime now)
    {
        // 여기에 작성
    }

    private void ShowMails(DateTime now)
    {
        // 여기에 작성
    }

    private int ReceiveAll()
    {
        // 여기에 작성
        return 0;
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- `DateTime`끼리는 `<=`로 비교하고, 빼면 `TimeSpan`이 나온다.
- 반복하면서 지울 때는 **뒤에서부터** 돈다.
- 받은 우편은 목록에서 지우면 두 번 받을 수 없다.

관련 페이지: [앱의 상태](app-state.html), [배열과 리스트](list.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System;
using System.Collections.Generic;
using UnityEngine;

public class Mail
{
    public string title;
    public int gold;
    public DateTime expireTime;
}

public class MailTask : MonoBehaviour
{
    private readonly List<Mail> mails = new List<Mail>
    {
        new Mail { title = "점검 보상", gold = 100, expireTime = new DateTime(2026, 3, 12, 9, 0, 0) },
        new Mail { title = "출석 보상", gold = 500, expireTime = new DateTime(2026, 3, 10, 0, 0, 0) },
        new Mail { title = "이벤트", gold = 200, expireTime = new DateTime(2026, 3, 10, 18, 0, 0) },
    };

    private void Start()
    {
        DateTime now = new DateTime(2026, 3, 10, 9, 0, 0);
        RemoveExpired(now);
        ShowMails(now);
        Debug.Log($"골드 {ReceiveAll()}");
        Debug.Log($"골드 {ReceiveAll()}");
        // 출력: 지난 우편 1개, 점검 보상 2일, 이벤트 9시간, 골드 300, 골드 0
    }

    private void RemoveExpired(DateTime now)
    {
        int removed = 0;
        for (int i = mails.Count - 1; i >= 0; i--)
        {
            if (mails[i].expireTime <= now)
            {
                mails.RemoveAt(i);
                removed++;
            }
        }
        Debug.Log($"지난 우편 {removed}개");
    }

    private void ShowMails(DateTime now)
    {
        foreach (Mail mail in mails)
        {
            Debug.Log($"{mail.title} {FormatLeft(mail.expireTime - now)}");
        }
    }

    private string FormatLeft(TimeSpan left)
    {
        return left.Days >= 1 ? $"{left.Days}일" : $"{(int)(left.TotalMinutes / 60)}시간";
    }

    private int ReceiveAll()
    {
        int gold = 0;
        foreach (Mail mail in mails)
        {
            gold += mail.gold;
        }
        mails.Clear();
        return gold;
    }
}
```

`now`를 매개변수로 받으면 시험할 때는 정한 시각을, 게임에서는 `DateTime.UtcNow`를 넘길 수 있다.

</details>

## 더 해보기

- 한 시간보다 짧으면 `30분`으로 표시한다.
- 기한이 가까운 우편부터 보이게 [정렬](lg-04.html)한다.
- 지난 우편을 바로 지우지 않고 `기한 지남`으로 하루 동안 보여 준다.
