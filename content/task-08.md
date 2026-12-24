# 과제 8: 파티 만들기
> 클래스로 동료를 만들고 목록에 담아 계산한다.

## 만들 것

동료 세 명의 전체 공격력, 살아 있는 수, 가장 약한 동료를 구한다.

## 조건

- [ ] `Member` 클래스에 이름, 체력, 공격력을 넣는다.
- [ ] 체력이 0인 동료의 공격력은 더하지 않는다.
- [ ] 가장 약한 동료는 **살아 있는** 동료 중에서 찾는다.

## 시작 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class Member
{
    public string memberName;
    public int hp;
    public int attack;
}

public class PartyTask : MonoBehaviour
{
    private readonly List<Member> party = new List<Member>
    {
        new Member { memberName = "전사", hp = 80, attack = 12 },
        new Member { memberName = "궁수", hp = 0, attack = 20 },
        new Member { memberName = "마법사", hp = 35, attack = 25 }
    };

    private void Start()
    {
        // 여기에 작성
        // 목표: 공격력 37, 생존 2, 가장 약함 마법사
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 함수 세 개로 나눈다: `GetTotalAttack`, `CountAlive`, `FindWeakest`
- `FindWeakest`는 `null`에서 시작해 더 약한 동료를 만날 때마다 바꾼다.

관련 페이지: [클래스](class.html), [10일: 찾는 함수](fn-10.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class Member
{
    public string memberName;
    public int hp;
    public int attack;

    public bool IsAlive => hp > 0;
}

public class PartyTask : MonoBehaviour
{
    private readonly List<Member> party = new List<Member>
    {
        new Member { memberName = "전사", hp = 80, attack = 12 },
        new Member { memberName = "궁수", hp = 0, attack = 20 },
        new Member { memberName = "마법사", hp = 35, attack = 25 }
    };

    private void Start()
    {
        Debug.Log($"공격력 {GetTotalAttack()}");
        Debug.Log($"생존 {CountAlive()}");
        Debug.Log($"가장 약함 {FindWeakest()?.memberName}");
        // 출력: 공격력 37, 생존 2, 가장 약함 마법사
    }

    private int GetTotalAttack()
    {
        int total = 0;
        foreach (Member member in party)
        {
            if (member.IsAlive)
            {
                total += member.attack;
            }
        }
        return total;
    }

    private int CountAlive()
    {
        int count = 0;
        foreach (Member member in party)
        {
            if (member.IsAlive)
            {
                count++;
            }
        }
        return count;
    }

    private Member FindWeakest()
    {
        Member weakest = null;
        foreach (Member member in party)
        {
            if (member.IsAlive && (weakest == null || member.hp < weakest.hp))
            {
                weakest = member;
            }
        }
        return weakest;
    }
}
```

</details>

## 더 해보기

- 모두 쓰러졌을 때 `가장 약함` 뒤가 비는지 확인하고 `없음`으로 바꾼다.
- 가장 약한 동료를 20 회복하는 `HealWeakest`를 만든다.
