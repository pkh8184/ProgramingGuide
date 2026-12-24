# 무작위 맵 만들기
> 시작할 때마다 다른 동굴 모양의 맵을 만든다.

## 동작

한 칸에서 시작해 무작위로 걸으며 지나간 곳을 바닥으로 만든다. 항상 이어진 맵이 나온다.

## 작성 방법

`GameObject > 2D Object > Tilemap > Rectangular`를 두 개 만든다. 하나는 바닥, 하나는 벽이고 벽에는 `Tilemap Collider 2D`를 붙인다.

```csharp file
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Tilemaps;

public class CaveMaker : MonoBehaviour
{
    [SerializeField] private Tilemap floorMap;
    [SerializeField] private Tilemap wallMap;
    [SerializeField] private TileBase floorTile;
    [SerializeField] private TileBase wallTile;
    [SerializeField] private int floorCount = 300;

    private readonly Vector3Int[] ways =
    {
        new Vector3Int(1, 0, 0), new Vector3Int(-1, 0, 0),
        new Vector3Int(0, 1, 0), new Vector3Int(0, -1, 0)
    };

    private void Start()
    {
        HashSet<Vector3Int> floors = Walk(floorCount);
        foreach (Vector3Int cell in floors)
        {
            floorMap.SetTile(cell, floorTile);
        }
        MakeWalls(floors);
    }

    private HashSet<Vector3Int> Walk(int count)
    {
        HashSet<Vector3Int> floors = new HashSet<Vector3Int>();
        Vector3Int now = new Vector3Int(0, 0, 0);
        floors.Add(now);

        while (floors.Count < count)
        {
            now += ways[Random.Range(0, ways.Length)];
            floors.Add(now);            // 이미 있으면 늘지 않는다
        }
        return floors;
    }

    private void MakeWalls(HashSet<Vector3Int> floors)
    {
        foreach (Vector3Int cell in floors)
        {
            for (int x = -1; x <= 1; x++)
            {
                for (int y = -1; y <= 1; y++)
                {
                    Vector3Int side = cell + new Vector3Int(x, y, 0);
                    if (!floors.Contains(side))
                    {
                        wallMap.SetTile(side, wallTile);
                    }
                }
            }
        }
    }
}
```

벽은 바닥 주위의 8칸을 확인한다. 대각선을 빼면 모서리에 틈이 생긴다.

시작 위치는 항상 (0, 0) 칸이므로 플레이어를 그 근처에 둔다.

## 같은 맵 다시 만들기

`Start` 맨 앞에 `Random.InitState(1234);`를 넣으면 항상 같은 맵이 나온다. 이 숫자를 **시드**라고 한다.

| 쓰는 곳 | 시드 |
|---|---|
| 버그를 다시 확인할 때 | 문제가 난 숫자를 그대로 넣는다 |
| 오늘의 맵 | 날짜를 숫자로 바꿔 넣는다 |

## 확인

- [ ] 실행할 때마다 모양이 다르다.
- [ ] 갈 수 없는 바닥이 없다.
- [ ] 벽에 틈이 없다.

## 주의할 점

- 수천 칸이면 시작할 때 잠깐 멈출 수 있다. 불러오는 화면을 먼저 보여 준다.
- 완전히 무작위면 재미없는 맵도 나온다. 보물과 출구는 시작 위치에서 먼 칸에 놓는다.
