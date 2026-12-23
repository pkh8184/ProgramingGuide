# 만들 게임: 코인 러시
> 적을 피하면서 코인 10개를 모으는 2D 게임.

아래는 완성하면 나올 게임을 미리 해볼 수 있게 만든 것이다. 화면을 누르고 **WASD** 또는 **방향키**로 움직인다. 터치 화면에서는 누른 곳으로 움직인다.

{{preview}}

## 규칙

- 파란 플레이어를 움직여 노란 코인을 먹는다.
- 코인을 먹으면 점수가 1 오르고, 코인은 다른 곳에 다시 나타난다.
- 3초마다 빨간 적이 생겨 플레이어를 따라온다.
- 적에 닿으면 체력이 1 줄고 그 적은 사라진다.
- 코인 10개를 모으면 승리, 체력 3이 모두 없어지면 패배한다.
- 끝난 뒤 R을 누르면 다시 시작한다.

## 스크립트 구성

역할마다 파일을 하나씩 만든다.

| 파일 | 역할 | 사용하는 개념 |
|---|---|---|
| `PlayerMove` | 플레이어 이동 | [키 입력](input.html), [이동](movement.html) |
| `GameManager` | 점수, 글자, 승패, 재시작 | [글자 표시](ui-text.html), [조건문](condition.html) |
| `Coin` | 획득과 위치 변경 | [충돌](collision.html), [스크립트 연결](combo-connect.html) |
| `PlayerHealth` | 체력과 데미지 | [조합 1](combo-hp.html) |
| `Enemy` | 플레이어 추적 | [이동](movement.html) |
| `EnemySpawner` | 3초마다 적 생성 | [조합 2](combo-timer.html), [프리팹](prefab.html) |

## 스크립트 사이의 연결

```text
Coin          → GameManager    점수를 1 올려라
PlayerHealth  → GameManager    체력을 표시해라, 졌다
EnemySpawner  → Enemy          적을 만든다
Enemy         → Player         위치를 보고 따라간다
```

`GameManager`는 게임의 진행 상태를 관리한다. 다른 스크립트는 점수나 승패를 직접 바꾸지 않고 `GameManager`에 요청한다.

## 만드는 순서

각 단계가 끝날 때마다 실행해서 확인한다. 앞 단계가 되지 않으면 다음으로 넘어가지 않는다.

1. [프로젝트 준비](game-project.html)
2. [플레이어 이동](game-player.html)
3. [점수와 승패 관리](game-manager.html)
4. [코인](game-coin.html)
5. [체력](game-health.html)
6. [적](game-enemy.html)
7. [적 생성](game-spawner.html)
8. [마무리와 확장](game-finish.html)
9. [일시 정지와 확장](game-upgrade.html)
