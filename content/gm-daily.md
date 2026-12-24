# 출석 보상
> 날짜가 바뀌면 하루에 한 번 보상을 준다.

## 동작

매일 오면 1일부터 7일까지 이어지고, 하루를 빠지면 1일로 돌아간다. 7일 다음은 다시 1일이다.

## 날짜 규칙

```csharp file
using System;
using UnityEngine;

public class DailyReward
{
    public DateTime LastDate { get; private set; }
    public int StreakDay { get; private set; }

    public DailyReward(DateTime lastDate, int day)
    {
        LastDate = lastDate;
        StreakDay = day;
    }

    public bool TryClaim(DateTime now)
    {
        DateTime today = now.Date;            // 시각을 버리고 날짜만 남긴다
        if (today <= LastDate)
        {
            return false;                     // 오늘 이미 받았다
        }

        bool isNextDay = (today - LastDate).Days == 1;
        StreakDay = isNextDay ? StreakDay % 7 + 1 : 1;
        LastDate = today;
        return true;
    }
}

public class DailyTest : MonoBehaviour
{
    private void Start()
    {
        DailyReward daily = new DailyReward(new DateTime(2026, 1, 1), 1);
        Claim(daily, new DateTime(2026, 1, 1, 23, 0, 0));    // 같은 날
        Claim(daily, new DateTime(2026, 1, 2, 0, 5, 0));     // 다음 날
        Claim(daily, new DateTime(2026, 1, 5, 9, 0, 0));     // 이틀 빠짐
        // 출력: False 1, True 2, True 1
    }

    private void Claim(DailyReward daily, DateTime now)
    {
        bool isClaimed = daily.TryClaim(now);
        Debug.Log($"{isClaimed} {daily.StreakDay}");
    }
}
```

24시간이 지났는지가 아니라 **날짜가 바뀌었는지**를 본다. 밤 11시에 받고 다음 날 아침에도 받을 수 있다.

## 저장하고 불러오기

```csharp file
using System;
using UnityEngine;

public static class DailySave
{
    public static void Save(DateTime lastDate, int day)
    {
        PlayerPrefs.SetString("dailyDate", lastDate.Ticks.ToString());
        PlayerPrefs.SetInt("dailyDay", day);
        PlayerPrefs.Save();
    }

    public static DateTime LoadDate()
    {
        return long.TryParse(PlayerPrefs.GetString("dailyDate", ""), out long ticks)
            ? new DateTime(ticks)
            : new DateTime(2000, 1, 1);      // 받은 적이 없다
    }
}
```

`Ticks`는 날짜를 숫자 하나로 바꾼 값이다. 나라마다 다른 날짜 표시의 영향을 받지 않는다.

앱을 켤 때 `new DailyReward(DailySave.LoadDate(), PlayerPrefs.GetInt("dailyDay", 0))`를 만들고 `TryClaim(DateTime.Now)`를 실행한다.

## 확인

- [ ] 받은 뒤 앱을 껐다 켜도 다시 받을 수 없다.
- [ ] 처음 설치하면 1일 보상을 받는다.

## 주의할 점

- 휴대폰의 날짜를 앞으로 바꾸면 미리 받을 수 있다. 혼자 하는 게임이면 괜찮지만, 결제와 관련된 보상은 서버 시각이 필요하다.
- 하루 빠졌다고 모두 잃으면 그만두기 쉽다. 이어지게 하거나 하루는 봐주는 방법도 있다.
