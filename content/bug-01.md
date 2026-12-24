# 버그 1: 하나 모자란 반복
> 마지막 하나를 빼먹거나 하나를 더 읽는 반복을 찾는다.

## 버그 찾기 20일을 하는 방법

1. **증상**과 **문제 코드**만 보고 원인을 한 문장으로 적는다.
2. **확인하는 방법**대로 값을 출력해 추측이 맞는지 본다.
3. 코드를 고쳐 `// 목표:`와 같은 결과가 나오면 답을 펼쳐 비교한다.

문제 코드의 `// 출력:`은 고치기 전에 실제로 나오는 결과다.

## 증상

1레벨부터 5레벨까지 레벨마다 `레벨 x 10` 골드를 준다. 합계가 150이어야 하는데 100이 나온다. 오류는 없다.

## 문제 코드

```csharp file
using UnityEngine;

public class LevelReward : MonoBehaviour
{
    [SerializeField] private int lastLevel = 5;

    private void Start()
    {
        Debug.Log(TotalReward());
        // 목표: 150
        // 출력: 100
    }

    private int TotalReward()
    {
        int total = 0;
        for (int level = 1; level < lastLevel; level++)
        {
            total += level * 10;
        }
        return total;
    }
}
```

## 확인하는 방법

- 반복 안의 첫 줄에 `Debug.Log(level);`을 넣는다.
- 출력된 숫자를 손으로 적은 `1, 2, 3, 4, 5`와 비교한다. 특히 **처음**과 **마지막**을 본다.

<details class="answer"><summary>힌트 보기</summary>

- 결과가 정확히 50만큼 모자란다. 50은 몇 레벨의 보상인가?
- `level`이 5일 때 `level < lastLevel`은 참인가, 거짓인가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`5 < 5`는 거짓이라 5레벨에서 반복이 끝난다. 마지막 값도 포함하려면 `<=`를 쓴다.

```csharp file
using UnityEngine;

public class LevelReward : MonoBehaviour
{
    [SerializeField] private int lastLevel = 5;

    private void Start()
    {
        Debug.Log(TotalReward());
        // 출력: 150
    }

    private int TotalReward()
    {
        int total = 0;
        for (int level = 1; level <= lastLevel; level++)
        {
            total += level * 10;
        }
        return total;
    }
}
```

</details>

## 시작과 끝을 정하는 기준

| 반복하는 것 | 시작 | 조건 |
|---|---|---|
| 배열과 리스트의 번호 | 0 | `i < items.Length`, `i < items.Count` |
| 1부터 N까지의 숫자 | 1 | `i <= last` |
| 뒤에서 앞으로 | `Count - 1` | `i >= 0` |
| 이웃한 두 칸 비교 | 0 | `i < items.Length - 1` |

## 같은 실수가 나는 곳

- 배열에 `i <= items.Length`를 쓴다. 없는 칸을 읽어 `IndexOutOfRangeException`이 난다.
- 뒤에서부터 돌 때 `i > 0`을 쓴다. 0번 칸이 빠진다.
- 웨이브 번호를 0부터 세면서 화면에도 그대로 보여 준다. 첫 웨이브가 "웨이브 0"이 된다.

번호가 왜 0부터인지는 [배열과 리스트](list.html), 반복의 형식은 [반복](loop.html)에서 다시 본다.
