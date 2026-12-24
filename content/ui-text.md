# 화면에 글자 표시
> 점수나 체력을 게임 화면에 보여 주는 방법.

## 뜻

**UI**는 점수, 버튼, 체력처럼 화면에 표시되는 정보다. 글자는 **TextMeshPro**로 표시한다. UI는 **Canvas**라는 게임오브젝트 안에 들어간다.

## 주로 쓰는 곳

점수, 남은 체력, 남은 시간, 게임 오버 문구에 쓴다.

## 작성 방법

### 글자 만들기

1. Hierarchy를 오른쪽 클릭하고 **UI > Text - TextMeshPro**를 누른다.
2. 처음이면 창이 뜬다. **Import TMP Essentials**를 누르고 창을 닫는다.
3. Canvas 안에 생긴 글자의 이름을 `ScoreText`로 바꾼다.
4. Inspector에서 위치와 글자 크기(Font Size)를 조절한다.

### 코드로 내용 바꾸기

```csharp file
using UnityEngine;
using TMPro;

public class ScoreView : MonoBehaviour
{
    [SerializeField] private TMP_Text scoreText;

    private int score;

    private void Start()
    {
        AddScore(10);
    }

    public void AddScore(int amount)
    {
        score += amount;
        scoreText.text = "Score " + score;
    }
}
```

`scoreText`는 글자 게임오브젝트이고, `scoreText.text`는 그 안에 표시되는 문구다. 스크립트를 빈 게임오브젝트에 붙이고 `Score Text` 항목에 그 글자를 끌어다 놓는다.

## 주의할 점

- **기본 글꼴에는 한글이 없다.** 한글을 넣으면 네모로 표시된다. 처음에는 영어로 쓰고, 필요하면 한글 글꼴 파일을 추가한다.
- 변수의 값을 바꿔도 화면의 글자는 저절로 바뀌지 않는다. 값이 바뀔 때마다 `text`도 바꾼다.
- 글자를 만들면 **EventSystem**도 함께 생긴다. 버튼 입력에 필요하므로 지우지 않는다.

## 직접 해보기

[Start와 Update](lifecycle.html)의 시간 재기 코드를 이용해 지난 시간을 표시한다. `time.ToString("F1")`은 소수점 아래 한 자리까지 표시한다.
