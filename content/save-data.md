# 저장하기
> 최고 점수와 게임 진행을 저장하고 불러온다.

## 간단한 값: PlayerPrefs

```csharp file
using UnityEngine;

public class BestScore : MonoBehaviour
{
    private const string Key = "BestScore";

    public int Load()
    {
        return PlayerPrefs.GetInt(Key, 0);   // 저장된 값이 없으면 0
    }

    public void SaveIfBest(int score)
    {
        if (score > Load())
        {
            PlayerPrefs.SetInt(Key, score);
            PlayerPrefs.Save();
        }
    }
}
```

`const`는 바꿀 수 없는 고정값이다. 저장할 때와 불러올 때 같은 이름을 쓰도록 한 곳에 적는다.

## 여러 데이터: JSON 파일

저장할 데이터를 클래스로 묶고 글자로 바꿔 파일에 쓴다. 이 글자의 형식을 JSON이라고 한다.

```csharp file
using System;
using System.Collections.Generic;
using System.IO;
using UnityEngine;

[Serializable]
public class SaveData
{
    public int stage = 1;
    public int coin;
    public List<string> items = new List<string>();
}

public class SaveManager : MonoBehaviour
{
    private string FilePath => Path.Combine(Application.persistentDataPath, "save.json");

    public void Save(SaveData data)
    {
        string json = JsonUtility.ToJson(data, true);
        File.WriteAllText(FilePath, json);
    }

    public SaveData Load()
    {
        if (!File.Exists(FilePath))
        {
            return new SaveData();   // 처음 시작
        }

        try
        {
            string json = File.ReadAllText(FilePath);
            return JsonUtility.FromJson<SaveData>(json) ?? new SaveData();
        }
        catch (Exception error)
        {
            Debug.LogError("저장 파일을 읽지 못했다: " + error.Message);
            return new SaveData();
        }
    }
}
```

| 부분 | 하는 일 |
|---|---|
| `[Serializable]` | 이 클래스를 저장할 수 있게 표시한다 |
| `ToJson(data, true)` | 데이터를 글자로 바꾼다. `true`는 보기 좋게 줄을 나눈다 |
| `FromJson<SaveData>` | 글자를 다시 데이터로 바꾼다 |
| `try`, `catch` | 오류가 나도 게임이 멈추지 않게 처리한다 |
| `??` | 왼쪽이 비어 있으면 오른쪽을 쓴다 |

## 비교

| | PlayerPrefs | JSON 파일 |
|---|---|---|
| 코드 | 짧다 | 길다 |
| 데이터가 많을 때 | 이름을 하나씩 관리해야 한다 | 클래스에 변수만 추가하면 된다 |
| 추천 | 소리 크기, 최고 점수 | 스테이지, 아이템, 코인 |

## 주의할 점

- `JsonUtility`는 `Dictionary`와 프로퍼티를 저장하지 못한다. `public` 변수나 `[SerializeField]` 변수만 저장한다.
- 이미 배포한 게임의 저장 변수 이름을 바꾸면 이전 값을 읽지 못한다.
- 둘 다 사용자가 고칠 수 있다. 돈이나 순위처럼 중요한 값은 서버에서 확인해야 한다.
- 휴대폰에서는 게임이 갑자기 꺼질 수 있다. 끝날 때만 저장하지 말고 스테이지 완료처럼 중요한 순간마다 저장한다.
