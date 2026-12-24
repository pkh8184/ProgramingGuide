# 버그 18: 무작위가 이상하다
> 끝값이 절대 나오지 않거나 항상 같은 값이 나온다.

## 증상

주사위를 아무리 굴려도 6이 나오지 않는다. 뽑기는 몇 번을 해도 같은 것만 나온다.

## 문제 코드

각각 1000번 굴려 **몇 종류**가 나왔는지 센다. 정상이면 1~6의 6종류다.

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class DiceTest : MonoBehaviour
{
    private void Start()
    {
        HashSet<int> diceKinds = new HashSet<int>();
        HashSet<int> drawKinds = new HashSet<int>();

        for (int i = 0; i < 1000; i++)
        {
            diceKinds.Add(RollDice());
            drawKinds.Add(DrawNumber());
        }

        Debug.Log($"주사위 {diceKinds.Count}종류");
        Debug.Log($"뽑기 {drawKinds.Count}종류");
        // 목표: 주사위 6종류, 뽑기 6종류
        // 출력: 주사위 5종류, 뽑기 1종류
    }

    private int RollDice()
    {
        return Random.Range(1, 6);
    }

    private int DrawNumber()
    {
        System.Random random = new System.Random(7);
        return random.Next(1, 7);
    }
}
```

## 확인하는 방법

무작위는 한두 번 봐서는 알 수 없다. **많이 돌려서 센다.**

- 가장 작은 값과 가장 큰 값이 나오는지 확인한다.
- 종류의 수를 센다. 횟수까지 보려면 [과제 11: 확률 뽑기](task-11.html)처럼 값마다 센다.

<details class="answer"><summary>힌트 보기</summary>

- `Random.Range`에 정수를 넣으면 두 번째 수는 포함되는가?
- `System.Random`은 같은 시드로 만들면 같은 순서로 값을 준다. 이 코드는 언제 만드는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

- 정수 `Random.Range(1, 6)`은 1~5다. 끝값 6은 나오지 않는다.
- 뽑을 때마다 시드 7로 **새로** 만들어서 항상 첫 번째 값만 받는다. 한 번 만들고 계속 쓴다.

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class DiceTest : MonoBehaviour
{
    private readonly System.Random random = new System.Random(7);

    private void Start()
    {
        HashSet<int> diceKinds = new HashSet<int>();
        HashSet<int> drawKinds = new HashSet<int>();

        for (int i = 0; i < 1000; i++)
        {
            diceKinds.Add(RollDice());
            drawKinds.Add(DrawNumber());
        }

        Debug.Log($"주사위 {diceKinds.Count}종류");
        Debug.Log($"뽑기 {drawKinds.Count}종류");
        // 출력: 주사위 6종류, 뽑기 6종류
    }

    private int RollDice()
    {
        return Random.Range(1, 7);
    }

    private int DrawNumber()
    {
        return random.Next(1, 7);
    }
}
```

시드 7을 그대로 두면 게임을 켤 때마다 같은 순서가 나온다. 매번 다르게 하려면 `new System.Random()`으로 만든다.

</details>

## 끝값이 나오는지 정리

| 코드 | 나오는 값 |
|---|---|
| `Random.Range(0, 3)` | 0, 1, 2 |
| `Random.Range(0f, 3f)` | 0 이상 3 이하. 3도 나올 수 있다 |
| `Random.value` | 0 이상 1 이하 |
| `random.Next(0, 3)` | 0, 1, 2 |

배열에서 고를 때는 `Random.Range(0, items.Length)`가 맞다. `Length - 1`을 넣으면 마지막이 나오지 않는다.

## 같은 실수가 나는 곳

- `if (Random.Range(0, 1) == 0)`: 정수 0만 나와 항상 참이다. 절반은 `Random.value < 0.5f`로 적는다.
- `if`와 `else if`마다 `Random.value`를 새로 부른다. 확률이 어긋난다. 한 번 뽑아 변수에 담고 비교한다.
- 시드를 저장하고 이어서 할 때 시드만 되돌린다. 뽑은 횟수도 되돌려야 같은 순서로 이어진다.
