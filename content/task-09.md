# 과제 9: 몬스터 도감
> 이름으로 값을 찾는 Dictionary를 쓴다.

## 만들 것

잡은 몬스터의 수를 기록한다. 처음 잡으면 발견했다고 알려 준다.

## 조건

- [ ] `Dictionary<string, int>`를 쓴다.
- [ ] 도감에 없는 이름은 오류 없이 `등록되지 않음`을 출력한다.
- [ ] 마지막에 `발견한 종류/전체 종류`를 출력한다.

## 시작 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class MonsterBookTask : MonoBehaviour
{
    private readonly Dictionary<string, int> kills = new Dictionary<string, int>
    {
        { "슬라임", 0 },
        { "박쥐", 0 },
        { "해골", 0 }
    };

    private void Start()
    {
        Kill("슬라임");
        Kill("슬라임");
        Kill("박쥐");
        Kill("용");
        ShowProgress();
        // 목표: 슬라임 발견, 슬라임 2, 박쥐 발견, 등록되지 않음, 도감 2/3
    }

    private void Kill(string monster)
    {
        // 여기에 작성
    }

    private void ShowProgress()
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 있는지 먼저 `ContainsKey`로 확인한다. 없는 열쇠를 바로 읽으면 오류가 난다.
- 값만 차례로 볼 때는 `kills.Values`를 쓴다.

관련 페이지: [Dictionary와 빈 값 처리](dictionary-null.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class MonsterBookTask : MonoBehaviour
{
    private readonly Dictionary<string, int> kills = new Dictionary<string, int>
    {
        { "슬라임", 0 },
        { "박쥐", 0 },
        { "해골", 0 }
    };

    private void Start()
    {
        Kill("슬라임");
        Kill("슬라임");
        Kill("박쥐");
        Kill("용");
        ShowProgress();
        // 출력: 슬라임 발견, 슬라임 2, 박쥐 발견, 등록되지 않음, 도감 2/3
    }

    private void Kill(string monster)
    {
        if (!kills.ContainsKey(monster))
        {
            Debug.Log("등록되지 않음");
            return;
        }

        kills[monster]++;
        Debug.Log(kills[monster] == 1 ? $"{monster} 발견" : $"{monster} {kills[monster]}");
    }

    private void ShowProgress()
    {
        int found = 0;
        foreach (int count in kills.Values)
        {
            if (count > 0)
            {
                found++;
            }
        }
        Debug.Log($"도감 {found}/{kills.Count}");
    }
}
```

</details>

## 더 해보기

- 10마리를 잡을 때마다 `보상`을 출력한다.
