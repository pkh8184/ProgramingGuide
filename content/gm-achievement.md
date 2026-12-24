# 업적
> 정해진 횟수를 채우면 한 번만 알리고 저장한다.

## 동작

"적 100마리 처치"처럼 이름과 목표 횟수를 정한다. 채우는 순간 한 번 알리고 다시 알리지 않는다.

## 작성 방법

```csharp file
using System;
using System.Collections.Generic;
using UnityEngine;

public class Achievement
{
    public string id;
    public string title;
    public int goal;
    public int count;

    public bool IsDone => count >= goal;
}

public class AchievementList
{
    public event Action<Achievement> Completed;

    private readonly List<Achievement> items = new List<Achievement>();

    public void Register(string id, string title, int goal, int savedCount = 0)
    {
        items.Add(new Achievement { id = id, title = title, goal = goal, count = savedCount });
    }

    public void Progress(string id, int amount = 1)
    {
        foreach (Achievement item in items)
        {
            if (item.id != id || item.IsDone)
            {
                continue;
            }
            item.count += amount;
            if (item.IsDone)
            {
                Completed?.Invoke(item);
            }
        }
    }
}

public class AchievementTest : MonoBehaviour
{
    private readonly AchievementList achievements = new AchievementList();

    private void Start()
    {
        achievements.Completed += item => Debug.Log($"달성: {item.title}");
        achievements.Register("kill", "첫 사냥", 1);
        achievements.Register("kill", "사냥꾼", 3);
        achievements.Register("coin", "부자", 100);

        achievements.Progress("kill");
        achievements.Progress("coin", 40);
        achievements.Progress("kill", 2);
        achievements.Progress("kill");
        // 출력: 달성: 첫 사냥, 달성: 사냥꾼
    }
}
```

같은 `kill`로 업적을 여러 개 등록할 수 있다. 적이 죽을 때는 `Progress("kill")`만 실행하면 된다.

## 저장하기

업적마다 횟수를 저장한다. 이름에 목표를 함께 넣어 서로 구분한다.

```csharp file
using UnityEngine;

public static class AchievementSave
{
    public static void Save(string id, int goal, int count)
    {
        PlayerPrefs.SetInt($"achievement_{id}_{goal}", count);
    }

    public static int Load(string id, int goal)
    {
        return PlayerPrefs.GetInt($"achievement_{id}_{goal}", 0);
    }
}
```

`Register`의 `savedCount`에 불러온 값을 넣는다.

## 어떤 업적을 만들까

| 종류 | 예시 | 좋은 점 |
|---|---|---|
| 처음 | 첫 승리 | 시작하자마자 성취를 준다 |
| 누적 | 적 1000마리 | 오래 하면 누구나 얻는다 |
| 도전 | 맞지 않고 승리 | 다른 방법으로 해 보게 한다 |

## 확인

- [ ] 달성한 뒤에 계속해도 다시 알리지 않는다.
- [ ] 다시 실행해도 횟수가 이어진다.

## 주의할 점

- `id`는 출시한 뒤 바꾸지 않는다. 저장된 기록을 찾지 못한다. 화면에 보이는 `title`은 바꿔도 된다.
- 적이 죽을 때마다 `PlayerPrefs.Save()`를 하지 않는다. 앱이 멈출 때 한 번 한다.
