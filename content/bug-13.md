# 버그 13: 람다가 마지막 값만 쓴다
> 버튼 세 개가 모두 같은 번호로 동작한다.

## 증상

반복문으로 버튼마다 할 일을 등록했다. 어느 것을 눌러도 3번이 선택되고, 배열에 쓰면 범위를 벗어났다는 오류가 난다.

## 문제 코드

버튼 대신 `Action` 목록에 넣고 차례로 실행해 확인한다.

```csharp file
using System;
using System.Collections.Generic;
using UnityEngine;

public class StageButtons : MonoBehaviour
{
    private readonly List<Action> clicks = new List<Action>();

    private void Start()
    {
        for (int i = 0; i < 3; i++)
        {
            clicks.Add(() => Debug.Log($"스테이지 {i}"));
        }

        foreach (Action click in clicks)
        {
            click();
        }
        // 목표: 스테이지 0, 스테이지 1, 스테이지 2
        // 출력: 스테이지 3, 스테이지 3, 스테이지 3
    }
}
```

## 확인하는 방법

람다 **바깥**과 **안**에서 각각 `i`를 출력한다. 바깥은 0, 1, 2인데 안은 3, 3, 3이다. 등록할 때가 아니라 **실행할 때** 값을 읽는다는 뜻이다.

<details class="answer"><summary>힌트 보기</summary>

- 람다는 `i`의 값을 복사하지 않고 변수 `i`를 기억한다. `for`의 `i`는 몇 개인가?
- 반복할 때마다 새로 생기는 변수를 만들면 어떻게 되는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`for`의 `i`는 하나뿐이고 세 람다가 함께 쓴다. 실행할 때는 반복이 끝나 `i`가 3이다.

중괄호 안에서 만든 변수는 반복할 때마다 새로 생긴다. 거기에 값을 옮겨 담는다.

```csharp file
using System;
using System.Collections.Generic;
using UnityEngine;

public class StageButtons : MonoBehaviour
{
    private readonly List<Action> clicks = new List<Action>();

    private void Start()
    {
        for (int i = 0; i < 3; i++)
        {
            int stage = i;
            clicks.Add(() => Debug.Log($"스테이지 {stage}"));
        }

        foreach (Action click in clicks)
        {
            click();
        }
        // 출력: 스테이지 0, 스테이지 1, 스테이지 2
    }
}
```

`int stage`를 반복문 **밖**에 만들면 다시 하나를 함께 쓰게 되어 고쳐지지 않는다.

</details>

## 실제 버튼에 쓸 때

```csharp file
using UnityEngine;
using UnityEngine.UI;

public class StageMenu : MonoBehaviour
{
    [SerializeField] private Button[] buttons;

    private void Start()
    {
        for (int i = 0; i < buttons.Length; i++)
        {
            int stage = i;
            buttons[i].onClick.AddListener(() => SelectStage(stage));
        }
    }

    private void SelectStage(int stage)
    {
        Debug.Log($"스테이지 {stage + 1} 선택");
    }
}
```

## 반복문마다 다르다

| 반복문 | 람다에서 그대로 써도 되는가 |
|---|---|
| `for`의 `i` | 안 된다. 하나를 함께 쓴다 |
| `foreach`의 변수 | 된다. 반복마다 새로 생긴다 |
| `while` 밖에서 만든 변수 | 안 된다 |

## 같은 실수가 나는 곳

- 3초 뒤에 실행할 람다에서 `target`을 쓴다. 그사이 `target`이 바뀌면 다른 적을 때린다.
- 반복문에서 콜백이 있는 연출을 시작한다. 끝날 때 모두 마지막 카드를 뒤집는다.
