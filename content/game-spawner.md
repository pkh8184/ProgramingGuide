# 7단계: 적 생성
> 3초마다 화면 위쪽에서 적을 만든다.

## 코드

빈 게임오브젝트를 만들고 이름을 `EnemySpawner`로 바꾼다. 여기에 `EnemySpawner` 스크립트를 붙인다.

```csharp file game EnemySpawner
using UnityEngine;

public class EnemySpawner : MonoBehaviour
{
    [SerializeField] private GameObject enemyPrefab;
    [SerializeField] private float interval = 3f;

    private float timer;

    private void Update()
    {
        timer += Time.deltaTime;

        if (timer >= interval)
        {
            timer = 0f;
            SpawnEnemy();
        }
    }

    private void SpawnEnemy()
    {
        float x = Random.Range(-8f, 8f);
        Vector3 position = new Vector3(x, 6f, 0f);
        Instantiate(enemyPrefab, position, Quaternion.identity);
    }
}
```

## 연결

EnemySpawner 게임오브젝트를 선택하고 `Enemy Prefab` 항목에 **Prefabs 폴더의 Enemy**를 끌어다 놓는다. Hierarchy가 아니라 Project 창에 있는 것을 연결한다.

## 코드 설명

- [조합 2: 일정 시간마다 실행](combo-timer.html)과 같은 구조다. 문구를 출력하던 자리에 적 생성을 넣었다.
- 화면 위쪽 끝은 Y `5`다. Y `6`에서 만들면 화면 밖에서 나타나 내려오는 것처럼 보인다.
- 게임이 끝나면 `Time.timeScale`이 0이 되어 `Time.deltaTime`도 0이 된다. 따로 처리하지 않아도 적 생성이 멈춘다.

## 확인

- [ ] 3초마다 적이 하나씩 생긴다.
- [ ] 세 번 닿으면 `GAME OVER`가 나오고 멈춘다.
- [ ] R을 누르면 점수, 체력, 적이 모두 처음으로 돌아간다.

여기까지 되면 게임의 기본이 완성된 것이다.
