# 버그 12: Awake와 Start의 순서
> 다른 스크립트가 준비되기 전에 사용하는 곳을 찾는다.

## 증상

시작하자마자 `ScoreLabel`에서 `NullReferenceException`이 난다. 게임 중에 `Instantiate`로 만든 점수판에서는 나지 않는다.

## 문제 코드

서로 다른 게임오브젝트에 하나씩 붙어 있다.

`ScoreBoard.cs`

```csharp file bug12broken
using UnityEngine;

public class ScoreBoard : MonoBehaviour
{
    public static ScoreBoard Instance;

    public int Score { get; private set; }

    private void Start()
    {
        Instance = this;
        Score = 100;
    }
}
```

`ScoreLabel.cs`

```csharp file bug12broken
using TMPro;
using UnityEngine;

public class ScoreLabel : MonoBehaviour
{
    [SerializeField] private TMP_Text label;

    private void Awake()
    {
        label.text = $"점수 {ScoreBoard.Instance.Score}";
    }
}
```

## 확인하는 방법

두 스크립트의 `Awake`와 `Start` 첫 줄에 이름을 출력한다. Console에 나온 순서가 실제 실행 순서다.

```csharp
Debug.Log("ScoreBoard.Start");
```

오류가 난 줄의 점 앞은 `label`, `ScoreBoard.Instance` 두 개다. [버그 3](bug-03.html)의 방법으로 어느 쪽이 비었는지 가른다.

<details class="answer"><summary>힌트 보기</summary>

- 장면이 시작될 때 모든 `Awake`가 모든 `Start`보다 먼저 실행된다.
- `Instance`를 넣는 때와 읽는 때 중 어느 쪽이 먼저인가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`ScoreLabel.Awake`가 `ScoreBoard.Start`보다 먼저 실행되어 `Instance`가 비어 있다. 두 함수의 역할을 바꾼다.

- **`Awake`**: 자기 자신만 준비한다.
- **`Start`**: 준비가 끝난 다른 스크립트를 사용한다.

`ScoreBoard.cs`

```csharp file bug12fixed
using UnityEngine;

public class ScoreBoard : MonoBehaviour
{
    public static ScoreBoard Instance;

    public int Score { get; private set; }

    private void Awake()
    {
        Instance = this;
        Score = 100;
    }
}
```

`ScoreLabel.cs`

```csharp file bug12fixed
using TMPro;
using UnityEngine;

public class ScoreLabel : MonoBehaviour
{
    [SerializeField] private TMP_Text label;

    private void Start()
    {
        label.text = $"점수 {ScoreBoard.Instance.Score}";
    }
}
```

</details>

## 정해진 순서와 정해지지 않은 순서

| 비교 | 순서 |
|---|---|
| 한 스크립트의 `Awake` → `OnEnable` → `Start` | 항상 이 순서 |
| 장면에 처음부터 있는 A의 `Awake`와 B의 `Start` | `Awake`가 먼저 |
| A의 `Awake`와 B의 `Awake` | 정해지지 않았다 |
| A의 `Awake`와 B의 `OnEnable` | 정해지지 않았다 |

정해지지 않은 순서는 우연히 맞을 수 있다. 내 컴퓨터에서 되더라도 기대면 안 된다.

## 같은 실수가 나는 곳

- `OnEnable`에서 다른 스크립트의 `Instance`를 구독한다. 장면 시작 때는 아직 비어 있을 수 있다.
- `Instantiate` 직후 설정 함수를 부른다. `Awake`는 끝났지만 `Start`는 아직이라, `Start`가 설정한 값을 덮어쓴다.
- 처음부터 꺼 둔 게임오브젝트는 `Awake`도 실행되지 않는다. 꺼 둔 창에 `Instance`를 두지 않는다.

순서가 복잡해지면 한 스크립트가 차례로 불러 주는 편이 확실하다. 전체 순서는 [실행 순서](lifecycle.html)에 있다.
