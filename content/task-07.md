# 과제 7: 숫자 맞히기 (1주차 종합)
> 지금까지 배운 것으로 작은 게임의 규칙을 완성한다.

## 만들 것

숨은 숫자를 맞히는 게임이다. 틀리면 더 큰지 작은지 알려 준다.

## 조건

- [ ] 맞히면 몇 번 만에 맞혔는지 출력한다.
- [ ] 맞힌 뒤에 더 입력하면 `끝난 게임`을 출력하고 횟수는 늘리지 않는다.
- [ ] 판단은 `Guess` 함수 하나로 한다.

## 시작 코드

```csharp file
using UnityEngine;

public class GuessTask : MonoBehaviour
{
    private int secret = 37;

    private void Start()
    {
        Guess(50);
        Guess(20);
        Guess(37);
        Guess(10);
        // 목표: 더 작은 수, 더 큰 수, 정답 3번, 끝난 게임
    }

    private void Guess(int number)
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 함수가 끝나도 기억할 값은 클래스 안에 둔다: `count`, `isFinished`
- 끝난 게임인지 맨 먼저 확인한다.

관련 페이지: [함수](method.html), [조건문](condition.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class GuessTask : MonoBehaviour
{
    private int secret = 37;
    private int count;
    private bool isFinished;

    private void Start()
    {
        Guess(50);
        Guess(20);
        Guess(37);
        Guess(10);
        // 출력: 더 작은 수, 더 큰 수, 정답 3번, 끝난 게임
    }

    private void Guess(int number)
    {
        if (isFinished)
        {
            Debug.Log("끝난 게임");
            return;
        }

        count++;
        if (number == secret)
        {
            isFinished = true;
            Debug.Log($"정답 {count}번");
        }
        else if (number > secret)
        {
            Debug.Log("더 작은 수");
        }
        else
        {
            Debug.Log("더 큰 수");
        }
    }
}
```

</details>

## 더 해보기

- `secret`을 `Random.Range(1, 101)`로 정한다. 1부터 100까지 나온다.
- 7번 안에 못 맞히면 지게 한다.
- 4주차에 UI를 배우면 입력 칸을 붙인다.
