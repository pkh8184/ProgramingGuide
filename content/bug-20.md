# 버그 20: 종합 - 버그 다섯 개
> 한 코드에 숨은 버그 다섯 개를 하나씩 찾아 고친다.

## 증상

전투 결과 화면의 숫자가 전부 틀렸다. 규칙은 아래와 같다.

- 몬스터는 세 마리다. 체력은 10, 10, 40이다.
- 모두에게 15의 피해를 한 번 주고, 체력이 0 이하면 목록에서 뺀다.
- 처치율이 50% 이상이면 A, 30% 이상이면 B, 나머지는 C다.
- 보너스는 1~3라운드에 `라운드 x 10`씩 더한 값이다.

## 문제 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class BattleResult : MonoBehaviour
{
    private readonly List<int> monsterHps = new List<int> { 10, 10, 40 };

    private void Start()
    {
        List<int> startHps = monsterHps;
        int kills = AttackAll(15);

        float killRate = kills / startHps.Count;

        Debug.Log($"남음 {monsterHps.Count}");
        Debug.Log($"처음 {startHps.Count}");
        Debug.Log($"처치율 {Mathf.RoundToInt(killRate * 100f)}%");
        Debug.Log($"등급 {GetGrade(killRate)}");
        Debug.Log($"보너스 {GetBonus(3)}");
        // 목표: 남음 1, 처음 3, 처치율 67%, 등급 A, 보너스 60
        // 출력: 남음 2, 처음 2, 처치율 0%, 등급 C, 보너스 30
    }

    private int AttackAll(int damage)
    {
        int kills = 0;
        for (int i = 0; i < monsterHps.Count; i++)
        {
            monsterHps[i] -= damage;
            if (monsterHps[i] <= 0)
            {
                monsterHps.RemoveAt(i);
                kills++;
            }
        }
        return kills;
    }

    private string GetGrade(float killRate)
    {
        if (killRate >= 0.3f)
        {
            return "B";
        }
        if (killRate >= 0.5f)
        {
            return "A";
        }
        return "C";
    }

    private int GetBonus(int lastRound)
    {
        int bonus = 0;
        for (int round = 1; round < lastRound; round++)
        {
            bonus += round * 10;
        }
        return bonus;
    }
}
```

## 확인하는 방법

한꺼번에 고치지 않는다. **하나 고치고, 실행하고, 무엇이 바뀌었는지** 적는다.

앞의 값이 틀리면 뒤의 값도 틀린다. `Start`의 위에서 아래로, 먼저 계산되는 것부터 고친다.

| 결과 | 이 값을 만드는 곳 |
|---|---|
| 처음 | `startHps`를 만드는 줄 |
| 남음 | `AttackAll` |
| 처치율 | `kills`, `startHps.Count`, 나누는 줄 |
| 등급 | `killRate`, `GetGrade` |
| 보너스 | `GetBonus` |

보너스는 다른 값과 관계가 없다. 따로 떼어 확인할 수 있다.

<details class="answer"><summary>힌트 1: 볼 곳</summary>

- `List<int> startHps = monsterHps;`는 새 목록을 만드는가?
- `AttackAll`에서 두 번째 몬스터는 피해를 받았는가?
- `kills / startHps.Count`의 자료형은 무엇인가?
- `GetGrade`에서 A가 나올 수 있는 처치율이 있는가?
- `GetBonus(3)`에서 `round`는 몇까지 가는가?

</details>

<details class="answer"><summary>힌트 2: 다시 볼 페이지</summary>

[버그 1](bug-01.html), [버그 2](bug-02.html), [버그 4](bug-04.html), [버그 6](bug-06.html), [버그 7](bug-07.html)에 하나씩 있다.

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

고친 순서대로 결과가 어떻게 바뀌는지 비교한다.

| 고친 것 | 남음 | 처음 | 처치율 | 등급 | 보너스 |
|---|---|---|---|---|---|
| 고치기 전 | 2 | 2 | 0% | C | 30 |
| 1. 목록을 복사 | 2 | **3** | 0% | C | 30 |
| 2. 뒤에서부터 삭제 | **1** | 3 | 0% | C | 30 |
| 3. `float`로 나누기 | 1 | 3 | **67%** | **B** | 30 |
| 4. 좁은 조건 먼저 | 1 | 3 | 67% | **A** | 30 |
| 5. `<=`로 반복 | 1 | 3 | 67% | A | **60** |

3번을 고쳐야 4번 버그가 드러난다. 고쳤는데 여전히 틀리면 되돌리지 말고, **다른 버그가 더 있는지** 본다.

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class BattleResult : MonoBehaviour
{
    private readonly List<int> monsterHps = new List<int> { 10, 10, 40 };

    private void Start()
    {
        List<int> startHps = new List<int>(monsterHps);
        int kills = AttackAll(15);

        float killRate = (float)kills / startHps.Count;

        Debug.Log($"남음 {monsterHps.Count}");
        Debug.Log($"처음 {startHps.Count}");
        Debug.Log($"처치율 {Mathf.RoundToInt(killRate * 100f)}%");
        Debug.Log($"등급 {GetGrade(killRate)}");
        Debug.Log($"보너스 {GetBonus(3)}");
        // 출력: 남음 1, 처음 3, 처치율 67%, 등급 A, 보너스 60
    }

    private int AttackAll(int damage)
    {
        int kills = 0;
        for (int i = monsterHps.Count - 1; i >= 0; i--)
        {
            monsterHps[i] -= damage;
            if (monsterHps[i] <= 0)
            {
                monsterHps.RemoveAt(i);
                kills++;
            }
        }
        return kills;
    }

    private string GetGrade(float killRate)
    {
        if (killRate >= 0.5f)
        {
            return "A";
        }
        if (killRate >= 0.3f)
        {
            return "B";
        }
        return "C";
    }

    private int GetBonus(int lastRound)
    {
        int bonus = 0;
        for (int round = 1; round <= lastRound; round++)
        {
            bonus += round * 10;
        }
        return bonus;
    }
}
```

</details>

## 증상으로 찾는 20일 정리

| 증상 | 먼저 의심할 것 |
|---|---|
| 하나가 빠지거나 넘친다 | [반복의 끝](bug-01.html), [반복 중 삭제](bug-04.html) |
| 0이 나온다 | [정수 나눗셈](bug-02.html), [저장 이름](bug-14.html) |
| 오류로 멈춘다 | [빈 참조](bug-03.html), [실행 순서](bug-12.html) |
| 항상 같은 쪽으로만 간다 | [조건 순서](bug-06.html), [float 비교](bug-05.html), [무작위 범위](bug-18.html) |
| 두 번 일어난다 | [구독](bug-08.html), [코루틴](bug-09.html), [두 번 죽음](bug-17.html) |
| 두 번째부터 이상하다 | [함께 쓰는 목록](bug-07.html), [풀 초기화](bug-16.html) |
| 모두 마지막 값이다 | [람다](bug-13.html) |
| 아무 일도 안 일어난다 | [충돌 점검표](bug-11.html), [멈춘 시간](bug-15.html) |
| 기기마다 다르다 | [프레임 속도](bug-10.html), [휴대폰](bug-19.html) |

## 같은 실수가 나는 곳

내 게임에서 버그를 고칠 때마다 **증상, 원인, 고친 방법**을 한 줄씩 적어 둔다. 같은 사람은 같은 실수를 자주 한다. 이 기록이 가장 잘 맞는 점검표가 된다.
