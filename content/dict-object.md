# 물체를 다루는 함수 사전
> 물체를 만들고, 찾고, 움직이고, 없애는 함수와 값.

`( )`가 있으면 함수, 없으면 값이다.

## 출력

### Debug.Log {\bDebug\.Log\b}
Console 창에 값을 출력한다. 코드가 실행되는지 확인할 때 쓴다.

- **넣는 값**: 출력할 글자, 숫자, 변수

```csharp
int hp = 70;
Debug.Log("체력: " + hp);   // 체력: 70
```

## 만들기와 없애기

### Instantiate {\bInstantiate\(}
프리팹이나 물체를 복제해 장면에 만든다.

- **넣는 값**: 만들 물체, 위치, 회전
- **돌려주는 값**: 만들어진 물체
- **쓰는 곳**: 적, 총알, 아이템 생성

```csharp given GameObject:enemyPrefab
Vector3 position = new Vector3(0f, 6f, 0f);
GameObject enemy = Instantiate(enemyPrefab, position, Quaternion.identity);
```

### Destroy {\bDestroy\(}
물체를 없앤다. 두 번째 값을 넣으면 그 시간(초) 뒤에 없앤다.

- **넣는 값**: 없앨 물체, 기다릴 시간(생략 가능)

```csharp given GameObject:enemy
Destroy(enemy);         // 바로 없애기
Destroy(enemy, 2f);     // 2초 뒤에 없애기
Destroy(gameObject);    // 자기 자신 없애기
```

`Destroy(this)`는 물체가 아니라 스크립트만 없앤다. 물체를 없애려면 `gameObject`를 넣는다.

## 찾기

### GetComponent {\bGetComponent<}
같은 물체에 붙어 있는 컴포넌트를 가져온다.

- **`< >` 안**: 가져올 컴포넌트의 종류
- **돌려주는 값**: 찾은 컴포넌트. 없으면 비어 있다.
- **쓰는 곳**: `Start`에서 한 번 가져와 변수에 넣어 둔다.

```csharp
Rigidbody2D body = GetComponent<Rigidbody2D>();
```

### GameObject.FindWithTag {\bGameObject\.FindWithTag\b}
장면에서 태그가 일치하는 물체를 하나 찾는다.

- **넣는 값**: 태그 이름
- **돌려주는 값**: 찾은 물체. 없으면 비어 있다.

```csharp
GameObject player = GameObject.FindWithTag("Player");
```

장면 전체에서 찾으므로 `Update`에서 매번 쓰지 않는다.

### CompareTag {\.CompareTag\(}
물체의 태그가 같은지 확인한다.

- **넣는 값**: 비교할 태그 이름
- **돌려주는 값**: `true` 또는 `false`

```csharp given Collider2D:other
if (other.CompareTag("Player"))
{
    Debug.Log("플레이어와 닿음");
}
```

## 물체의 정보

### gameObject {\bgameObject\b}
스크립트가 붙은 물체 자신. `other.gameObject`처럼 앞에 다른 것이 있으면 그것이 붙은 물체다.

대문자로 시작하는 `GameObject`는 자료형, 소문자로 시작하는 `gameObject`는 실제 물체다.

```csharp
Debug.Log(gameObject.name);   // 자기 자신의 이름
Destroy(gameObject);          // 자기 자신 없애기
```

### transform {\btransform\b}
스크립트가 붙은 물체의 Transform. 위치, 회전, 크기를 읽거나 바꾼다.

```csharp
Debug.Log(transform.position);
transform.position = new Vector3(0f, 0f, 0f);
```

### position {\.position\b}
물체의 현재 위치. `transform.position`은 `Vector3`, Rigidbody2D의 `position`은 `Vector2`다.

```csharp
transform.position = new Vector3(3f, 0f, 0f);
```

### name {\.name\b|\bname\b(?= \+)}
Hierarchy에 표시되는 물체의 이름.

```csharp
Debug.Log(gameObject.name);
```

### color {\.color\b}
그림의 색. `SpriteRenderer`에서 쓴다.

```csharp given SpriteRenderer:spriteRenderer
spriteRenderer.color = Color.red;
```

### Color.red {\bColor\.red\b}
빨간색. `Color.blue`, `Color.yellow`, `Color.white`도 있다.

```csharp given SpriteRenderer:spriteRenderer
Color dangerColor = Color.red;
spriteRenderer.color = dangerColor;
```

## 움직이기

### MovePosition {\.MovePosition\(}
Rigidbody2D를 지정한 위치로 움직인다. `FixedUpdate`에서 쓴다.

- **넣는 값**: 도착할 위치 (`Vector2`)
- 이동할 거리가 아니라 **위치**를 넣는다. 그래서 현재 위치에 이동량을 더한다.

```csharp given Rigidbody2D:body
Vector2 move = new Vector2(1f, 0f) * 5f * Time.fixedDeltaTime;
body.MovePosition(body.position + move);
```

### Vector3.MoveTowards {\bVector3\.MoveTowards\b}
현재 위치에서 목표 쪽으로 정한 거리만큼 다가간 위치를 계산한다.

- **넣는 값**: 현재 위치, 목표 위치, 이번에 이동할 거리
- **돌려주는 값**: 새 위치. 목표를 지나치지 않는다.

계산만 하므로 결과를 `transform.position`에 넣어야 실제로 움직인다.

```csharp given Transform:target
transform.position = Vector3.MoveTowards(
    transform.position, target.position, 2f * Time.deltaTime);
```

## 타일맵

### WorldToCell {\.WorldToCell\(}
장면의 위치가 타일맵의 어느 칸인지 알려 준다.

- **넣는 값**: 위치 (`Vector3`)
- **돌려주는 값**: 칸 번호 (`Vector3Int`)

```csharp given UnityEngine.Tilemaps.Tilemap:ground
Vector3Int cell = ground.WorldToCell(transform.position);
```

### SetTile {\.SetTile\(}
타일맵의 한 칸에 타일을 놓는다. `null`을 넣으면 타일을 없앤다.

- **넣는 값**: 칸 번호, 놓을 타일

```csharp given UnityEngine.Tilemaps.Tilemap:ground
ground.SetTile(new Vector3Int(1, 0, 0), null);
```

## 켜고 끄기

### SetActive {\.SetActive\(}
물체를 켜거나 끈다. `true`는 켜기, `false`는 끄기다.

### activeSelf {\.activeSelf\b}
물체가 켜져 있는지 알려 준다.

### DontDestroyOnLoad {\bDontDestroyOnLoad\(}
장면이 바뀌어도 물체를 없애지 않는다.

## 더 찾기

### TryGetComponent {\.TryGetComponent\(}
컴포넌트가 있으면 참을 돌려주고 `out` 변수에 담는다. 있는지 모를 때 쓴다.

### GetComponentInParent {\bGetComponentInParent<}
자신과 부모에서 컴포넌트를 찾는다.

### FindObjectsByType {\b(Object\.)?FindObjectsByType<}
장면에서 정한 종류를 모두 찾는다. 느리므로 `Update`에서 쓰지 않는다.

### FindObjectsInactive.Include {\bFindObjectsInactive\.Include\b}
꺼진 물체도 함께 찾는다.

### FindObjectsSortMode.None {\bFindObjectsSortMode\.None\b}
찾은 결과를 정렬하지 않는다. 더 빠르다.

### tag {\.tag\b}
물체의 태그 이름.

## 물리

### linearVelocity {\.linearVelocity\b}
Rigidbody2D가 1초 동안 움직일 방향과 거리. Unity 6 이전에는 `velocity`였다.

### Physics2D.OverlapCircle {\bPhysics2D\.OverlapCircle\b}
정한 위치의 원 안에 Collider가 있는지 찾는다. 위치, 반지름, Layer를 넣는다.

### Physics2D.OverlapPoint {\bPhysics2D\.OverlapPoint\b}
정한 위치에 있는 Collider를 찾는다. 없으면 비어 있다.

### LayerMask {\bLayerMask\b}
확인할 Layer를 고르는 자료형.

## 모양과 위치

### localPosition {\.localPosition\b}
부모를 기준으로 한 위치.

### localScale {\.localScale\b}
부모를 기준으로 한 크기. 1이 원래 크기다.

### transform.right {\btransform\.right\b}
물체가 회전한 상태에서의 오른쪽 방향. 값을 넣으면 그쪽을 향해 돈다.

### sprite {\.sprite\b}
SpriteRenderer에 표시되는 그림.

### flipX {\.flipX\b}
그림을 좌우로 뒤집는다.

### Color.white, Color.yellow {\bColor\.(white|yellow)\b}
흰색, 노란색. SpriteRenderer에서 흰색은 그림의 원래 색이다.

## 카메라

### Camera.main {\bCamera\.main\b}
`MainCamera` 태그가 붙은 카메라. `Awake`에서 한 번 가져와 저장한다.

### ScreenToWorldPoint {\.ScreenToWorldPoint\(}
화면 위치(픽셀)를 게임 안의 위치로 바꾼다.

### WorldToScreenPoint {\.WorldToScreenPoint\(}
게임 안의 위치를 화면 위치(픽셀)로 바꾼다.

### Vector3.SmoothDamp {\bVector3\.SmoothDamp\b}
목표 위치로 부드럽게 다가가는 위치를 계산한다.

## 애니메이션

### Animator.StringToHash {\bAnimator\.StringToHash\b}
Animator의 항목 이름을 숫자로 바꾼다. 한 번 바꿔 두고 다시 쓴다.

### SetBool {\.SetBool\(}
Animator의 참/거짓 항목을 바꾼다. 달리는 중 같은 상태에 쓴다.

### SetTrigger {\.SetTrigger\(}
Animator에 한 번 일어난 일을 알린다. 공격, 점프에 쓴다.

## 소리와 효과

### Play {(?<=\b(sound|music|effect))\.Play\(}
소리나 효과를 재생한다.

### PlayOneShot {\.PlayOneShot\(}
앞의 소리를 끊지 않고 효과음을 겹쳐 재생한다.

### volume {\.volume\b}
소리 크기. 0부터 1까지다.

### AudioListener.volume {\bAudioListener\.volume\b}
게임 전체의 소리 크기.

## 출력

### Debug.LogWarning {\bDebug\.LogWarning\b}
Console에 노란 경고를 출력한다. 두 번째 값으로 물체를 넣으면 눌렀을 때 그 물체를 표시한다.

### Debug.LogError {\bDebug\.LogError\b}
Console에 빨간 오류를 출력한다.
