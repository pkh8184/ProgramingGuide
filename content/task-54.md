# 과제 54: 저장 칸 3개
> 칸마다 다른 게임을 저장하고 이어서 한다.

## 만들 것

시작 화면에 저장 칸이 세 개 있다. 빈 칸을 누르면 새 게임, 저장된 칸을 누르면 이어서 한다.

| 칸 | 표시 |
|---|---|
| 1 | `레벨 3  골드 250` / `2026-03-10 09:00` |
| 2 | `비어 있음` |

## 장면 준비

1. `칸 버튼`과 작은 `삭제` 버튼을 묶어 `SlotRow.cs`를 붙인다. 버튼 두 개와 글자를 연결한다.
2. 세 개로 복사하고 `Slot`을 0, 1, 2로 바꾼다.

## 조건

- [ ] 칸마다 파일이 따로 있다.
- [ ] 파일을 읽고 쓰는 코드는 한 클래스에만 있다.
- [ ] 파일이 망가져 있어도 게임이 멈추지 않는다.
- [ ] 지운 칸은 바로 `비어 있음`으로 바뀐다.
- [ ] 빈 칸에는 삭제 버튼이 보이지 않는다.

<details class="answer"><summary>힌트 보기</summary>

- 파일 이름에 칸 번호를 넣는다: `slot0.json`
- 읽을 수 없으면 `null`을 돌려주기로 정한다. 화면은 `null`이면 빈 칸으로 보여 준다.

관련 페이지: [저장하기](save-data.html), [Dictionary와 빈 값 처리](dictionary-null.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`SlotFiles.cs`

```csharp file task54
using System;
using System.IO;
using UnityEngine;

public static class SlotFiles
{
    public static SlotData Read(int slot)
    {
        string path = GetPath(slot);
        if (!File.Exists(path))
        {
            return null;
        }

        try
        {
            return JsonUtility.FromJson<SlotData>(File.ReadAllText(path));
        }
        catch (Exception error)
        {
            Debug.LogWarning($"{slot}번 칸을 읽을 수 없다: {error.Message}");
            return null;
        }
    }

    public static void Write(int slot, SlotData data)
    {
        data.savedAt = DateTime.Now.ToString("yyyy-MM-dd HH:mm");
        File.WriteAllText(GetPath(slot), JsonUtility.ToJson(data));
    }

    public static void Erase(int slot)
    {
        File.Delete(GetPath(slot));
    }

    private static string GetPath(int slot)
    {
        return Path.Combine(Application.persistentDataPath, $"slot{slot}.json");
    }
}

[Serializable]
public class SlotData
{
    public int level = 1;
    public int gold;
    public string savedAt;
}
```

`SlotRow.cs`

```csharp file task54
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class SlotRow : MonoBehaviour
{
    [SerializeField] private int slot;
    [SerializeField] private Button playButton;
    [SerializeField] private Button eraseButton;
    [SerializeField] private TMP_Text label;

    private void Start()
    {
        playButton.onClick.AddListener(PlaySlot);
        eraseButton.onClick.AddListener(EraseSlot);
        Refresh();
    }

    private void PlaySlot()
    {
        SlotData data = SlotFiles.Read(slot);
        if (data == null)
        {
            data = new SlotData();
        }
        else
        {
            data.level++;       // 확인용. 게임에서는 장면을 연다
            data.gold += 100;
        }
        SlotFiles.Write(slot, data);
        Refresh();
    }

    private void EraseSlot()
    {
        SlotFiles.Erase(slot);
        Refresh();
    }

    private void Refresh()
    {
        SlotData data = SlotFiles.Read(slot);
        eraseButton.gameObject.SetActive(data != null);
        label.text = data != null
            ? $"레벨 {data.level}  골드 {data.gold}\n{data.savedAt}"
            : "비어 있음";
    }
}
```

망가진 칸은 `비어 있음`으로 보인다. 누르면 새 게임으로 덮어쓰므로 Console의 경고를 꼭 확인한다.

</details>

## 더 해보기

- 삭제하기 전에 정말 지울지 묻는다. 되돌릴 수 없는 일에는 확인 창이 필요하다.
- 망가진 칸을 `읽을 수 없음`으로 구분하고, 누르면 새 게임을 시작할지 묻는다.
- 고른 칸 번호를 `static` 변수에 담아 게임 장면으로 넘긴다. [장면 전환](scene.html)
