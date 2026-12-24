# 웨이브 데이터
> 어떤 적이 몇 마리 나올지 코드 밖에서 정한다.

## 동작

웨이브마다 데이터 파일을 하나 만든다. 앞의 적을 모두 없애면 다음 웨이브가 시작된다.

## 작성 방법

`WaveData.cs`

```csharp file wavedata
using System;
using UnityEngine;

[Serializable]
public class WaveEntry
{
    public GameObject prefab;
    public int count = 5;
    public float interval = 0.5f;
}

[CreateAssetMenu(menuName = "게임/웨이브")]
public class WaveData : ScriptableObject
{
    public WaveEntry[] entries;
    public float restTime = 3f;
}
```

`WaveRunner.cs`

```csharp file wavedata
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class WaveRunner : MonoBehaviour
{
    [SerializeField] private WaveData[] waves;
    [SerializeField] private Transform[] spawnPoints;

    private readonly List<GameObject> enemies = new List<GameObject>();

    private IEnumerator Start()
    {
        for (int i = 0; i < waves.Length; i++)
        {
            Debug.Log($"웨이브 {i + 1}");
            yield return StartCoroutine(SpawnWave(waves[i]));
            yield return new WaitUntil(IsCleared);
            yield return new WaitForSeconds(waves[i].restTime);
        }
        Debug.Log("모두 막음");
    }

    private IEnumerator SpawnWave(WaveData wave)
    {
        foreach (WaveEntry entry in wave.entries)
        {
            for (int i = 0; i < entry.count; i++)
            {
                Transform point = spawnPoints[Random.Range(0, spawnPoints.Length)];
                enemies.Add(Instantiate(entry.prefab, point.position, Quaternion.identity));
                yield return new WaitForSeconds(entry.interval);
            }
        }
    }

    private bool IsCleared()
    {
        for (int i = enemies.Count - 1; i >= 0; i--)
        {
            if (enemies[i] == null)
            {
                enemies.RemoveAt(i);        // 없어진 적
            }
        }
        return enemies.Count == 0;
    }
}
```

## 만드는 순서

1. Project 창에서 `Create > 게임 > 웨이브`로 파일을 만든다.
2. `Entries`에 적 프리팹과 수를 넣는다.
3. 빈 게임오브젝트에 `WaveRunner`를 붙이고 파일을 순서대로 연결한다.
4. 화면 밖에 빈 게임오브젝트를 놓고 `Spawn Points`에 연결한다.

## 숫자 정하기

| 웨이브 | 내용 | 이유 |
|---|---|---|
| 1 | 약한 적 5 | 규칙을 익힌다 |
| 2 | 약한 적 10 | 수로 압박한다 |
| 3 | 새로운 적 2 | 새 적만 보여 준다 |
| 4 | 약한 적 8, 새로운 적 4 | 섞는다 |
| 5 | 약한 적 5 | 쉬어 간다 |

계속 어려워지기만 하면 지친다. 쉬운 웨이브를 사이에 둔다.

## 확인

- [ ] 마지막 적을 없애기 전에는 다음으로 넘어가지 않는다.
- [ ] 코드를 고치지 않고 웨이브를 하나 추가했다.

## 주의할 점

- 오브젝트 풀을 쓰면 적이 `null`이 되지 않는다. `!enemies[i].activeSelf`로 확인한다.
- 화면 밖으로 떨어진 적이 남으면 다음 웨이브가 오지 않는다. 맵 밖의 적을 없앤다.
