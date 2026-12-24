# 3단계: 점수와 승패 관리
> 점수, 체력 표시, 승패, 재시작을 맡는 GameManager를 만든다.

## 글자 만들기

Hierarchy에서 **UI > Text - TextMeshPro**로 세 개를 만든다. 처음에 뜨는 창에서는 **Import TMP Essentials**를 누른다.

Rect Transform 왼쪽 위의 네모 그림을 누르면 기준 위치(Anchor)를 고를 수 있다. 기준 위치를 먼저 고르고 Pos 값을 넣는다.

| 이름 | 기준 위치 | Pos X, Pos Y | Width, Height | Font Size |
|---|---|---|---|---|
| `ScoreText` | 왼쪽 위 (top left) | 160, -40 | 280, 50 | 36 |
| `HpText` | 오른쪽 위 (top right) | -160, -40 | 280, 50 | 36 |
| `ResultText` | 가운데 (middle center) | 0, 0 | 700, 200 | 60 |

`ResultText`의 **Alignment**는 가운데 정렬로 바꾼다.

이어서 **Canvas**를 선택하고 Canvas Scaler의 UI Scale Mode를 **Scale With Screen Size**, Reference Resolution을 `1280 x 720`으로 바꾼다. 화면 크기가 달라져도 글자 크기의 비율이 유지된다.

## 코드

빈 게임오브젝트(**Create Empty**)를 만들고 이름을 `GameManager`로 바꾼다. 여기에 `GameManager` 스크립트를 붙인다.

```csharp file game GameManager
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.SceneManagement;
using TMPro;

public class GameManager : MonoBehaviour
{
    [SerializeField] private TMP_Text scoreText;
    [SerializeField] private TMP_Text hpText;
    [SerializeField] private TMP_Text resultText;
    [SerializeField] private int clearScore = 10;

    private int score;
    private bool isFinished;

    private void Start()
    {
        Time.timeScale = 1f;
        resultText.text = "";
        scoreText.text = "Coin 0 / " + clearScore;
    }

    private void Update()
    {
        if (isFinished && Keyboard.current.rKey.wasPressedThisFrame)
        {
            SceneManager.LoadScene(SceneManager.GetActiveScene().name);
        }
    }

    public void AddScore(int amount)
    {
        if (isFinished)
        {
            return;
        }

        score += amount;
        scoreText.text = "Coin " + score + " / " + clearScore;

        if (score >= clearScore)
        {
            FinishGame("CLEAR!");
        }
    }

    public void ShowHp(int hp)
    {
        hpText.text = "HP " + hp;
    }

    public void FinishGame(string message)
    {
        if (isFinished)
        {
            return;
        }

        isFinished = true;
        resultText.text = message + "\nPress R";
        Time.timeScale = 0f;
    }
}
```

## 연결

`GameManager` 게임오브젝트를 선택하고 Inspector의 세 항목에 글자 게임오브젝트를 하나씩 끌어다 놓는다.

## 코드 설명

| 부분 | 하는 일 |
|---|---|
| `isFinished` | 게임이 끝났는지 기억해 두 번 끝나지 않게 한다 |
| `Time.timeScale = 0f` | 게임 시간을 멈춘다. `1f`이면 정상 속도다 |
| `\n` | 글자의 줄을 바꾼다 |
| `SceneManager.LoadScene(...)` | 현재 장면을 처음부터 다시 연다 |

시간이 멈춰도 `Update`는 계속 실행되므로 R 입력을 확인할 수 있다. 다시 시작하면 `Start`에서 시간을 `1f`로 되돌린다.

## 확인

- [ ] 왼쪽 위에 `Coin 0 / 10`이 나온다.
- [ ] 가운데 글자는 보이지 않는다.
- [ ] 오른쪽 위는 아직 처음 문구(`New Text`)여도 정상이다. 5단계에서 연결한다.
