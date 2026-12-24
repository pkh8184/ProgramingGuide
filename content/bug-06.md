# 버그 6: =와 ==, 조건의 순서
> 조건문이 항상 같은 쪽으로만 가는 이유를 찾는다.

## 증상

일반 몬스터인데 보스 음악이 나온다. 95점을 받았는데 등급이 C다. 빨간 오류는 없지만 Console에 **노란 경고**가 하나 있다.

## 문제 코드

```csharp file
using UnityEngine;

public class ResultJudge : MonoBehaviour
{
    private void Start()
    {
        ShowMusic(false);
        ShowGrade(95);
        // 목표: 일반 음악, S
        // 출력: 보스 음악, C
    }

    private void ShowMusic(bool isBoss)
    {
        if (isBoss = true)
        {
            Debug.Log("보스 음악");
        }
        else
        {
            Debug.Log("일반 음악");
        }
    }

    private void ShowGrade(int score)
    {
        if (score >= 60)
        {
            Debug.Log("C");
        }
        else if (score >= 80)
        {
            Debug.Log("A");
        }
        else if (score >= 90)
        {
            Debug.Log("S");
        }
        else
        {
            Debug.Log("F");
        }
    }
}
```

## 확인하는 방법

- Console 오른쪽 위에서 노란 경고 표시가 켜져 있는지 본다. `CS0665` 경고가 줄 번호까지 알려 준다.
- 등급은 95를 들고 위에서부터 한 줄씩 직접 판단한다. **처음 참이 되는 줄**에서 멈춘다.

<details class="answer"><summary>힌트 보기</summary>

- `=`는 넣기, `==`는 비교다. `isBoss = true`를 실행한 뒤 `isBoss`의 값은?
- `else if`는 앞의 조건이 거짓일 때만 확인한다. 95점은 `score >= 80`까지 갈 수 있는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

- `isBoss = true`는 `true`를 넣고, 넣은 값인 `true`가 조건이 된다. 항상 참이다.
- 95점은 `60 이상`에서 이미 참이 되어 끝난다. **좁은 조건을 먼저** 확인한다.

```csharp file
using UnityEngine;

public class ResultJudge : MonoBehaviour
{
    private void Start()
    {
        ShowMusic(false);
        ShowGrade(95);
        // 출력: 일반 음악, S
    }

    private void ShowMusic(bool isBoss)
    {
        if (isBoss)
        {
            Debug.Log("보스 음악");
        }
        else
        {
            Debug.Log("일반 음악");
        }
    }

    private void ShowGrade(int score)
    {
        if (score >= 90)
        {
            Debug.Log("S");
        }
        else if (score >= 80)
        {
            Debug.Log("A");
        }
        else if (score >= 60)
        {
            Debug.Log("C");
        }
        else
        {
            Debug.Log("F");
        }
    }
}
```

`bool`은 `== true`를 쓰지 않는다. `if (isBoss)`로 적으면 `=`를 잘못 쓸 일이 없다.

</details>

## bool에서만 조용히 넘어가는 이유

| 코드 | 결과 |
|---|---|
| `if (hp = 0)` | 컴파일 오류 `CS0029`. `int`는 조건이 될 수 없다 |
| `if (isDead = true)` | 경고 `CS0665`만 나오고 실행된다 |
| `if (isDead = other)` | 경고도 없이 실행된다. 가장 찾기 어렵다 |

## 같은 실수가 나는 곳

- 할인율: `level >= 1`을 먼저 확인해서 모든 손님이 가장 낮은 할인을 받는다.
- 공격 판정: "맞음"을 "치명타"보다 먼저 확인해서 치명타가 나오지 않는다.
- `else` 없이 `if`만 여러 개 쓰면 반대로 여러 줄이 함께 실행된다.
