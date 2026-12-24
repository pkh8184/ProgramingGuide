# 스테이지 선택과 잠금
> 앞 스테이지를 깨야 다음이 열리게 한다.

## 동작

처음에는 1스테이지만 열려 있다. 깨면 다음이 열리고, 앱을 껐다 켜도 남는다.

## 작성 방법

`StageProgress.cs`: 어디서나 쓰는 진행 기록이다.

```csharp file stage
using UnityEngine;

public static class StageProgress
{
    private const string Key = "unlockedStage";

    public static int Selected { get; set; } = 1;
    public static int Unlocked => PlayerPrefs.GetInt(Key, 1);

    public static void Clear(int stage)
    {
        if (stage + 1 > Unlocked)          // 이미 깬 스테이지를 다시 깨도 줄지 않는다
        {
            PlayerPrefs.SetInt(Key, stage + 1);
            PlayerPrefs.Save();
        }
    }
}
```

`StageSelect.cs`: 스테이지 선택 장면에 붙인다.

```csharp file stage
using TMPro;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public class StageSelect : MonoBehaviour
{
    [SerializeField] private Button buttonPrefab;
    [SerializeField] private Transform buttonParent;
    [SerializeField] private int stageCount = 10;

    private void Start()
    {
        for (int i = 1; i <= stageCount; i++)
        {
            int stage = i;                 // 버튼마다 자기 번호를 기억한다
            bool isOpen = stage <= StageProgress.Unlocked;

            Button button = Instantiate(buttonPrefab, buttonParent);
            button.interactable = isOpen;
            button.GetComponentInChildren<TMP_Text>().text = isOpen ? stage.ToString() : "잠김";
            button.onClick.AddListener(() => Open(stage));
        }
    }

    private void Open(int stage)
    {
        StageProgress.Selected = stage;
        SceneManager.LoadScene("Game");
    }
}
```

`StageLoader.cs`: `Game` 장면에 붙인다.

```csharp file stage
using UnityEngine;

public class StageLoader : MonoBehaviour
{
    [SerializeField] private GameObject[] stagePrefabs;

    private void Start()
    {
        int index = Mathf.Clamp(StageProgress.Selected - 1, 0, stagePrefabs.Length - 1);
        Instantiate(stagePrefabs[index]);
    }

    public void Win()
    {
        StageProgress.Clear(StageProgress.Selected);
    }
}
```

버튼의 부모에 `Grid Layout Group`을 붙이면 자동으로 줄을 맞춘다.

## 구조 비교

| 방법 | 장점 | 단점 |
|---|---|---|
| 스테이지마다 장면 | 눈으로 바로 편집한다 | 공통으로 고칠 것이 많다 |
| 장면 하나 + 스테이지 프리팹 | UI와 플레이어를 한 번만 만든다 | 프리팹을 열어 편집한다 |

위 코드는 두 번째 방법이다. 스테이지가 다섯 개를 넘으면 이쪽이 편하다.

## 확인

- [ ] 1스테이지를 깨면 2가 열린다.
- [ ] 1을 다시 깨도 열린 수가 줄지 않는다.
- [ ] `Game` 장면을 바로 실행하면 1스테이지가 나온다.

## 주의할 점

- `Game` 장면을 빌드 목록에 넣는다. [장면 전환](scene.html)을 본다.
- `for`의 `i`를 람다에 바로 쓰면 모든 버튼이 마지막 번호를 연다.
